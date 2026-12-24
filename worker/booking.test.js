import assert from 'node:assert/strict';
import { afterEach, beforeEach, describe, it, mock } from 'node:test';
import worker from './index.js';

const SITEVERIFY = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';

const envBase = () => ({
  TURNSTILE_SECRET: 'test-secret',
  TURNSTILE_HOSTNAMES: 'sladent.com,www.sladent.com',
  BOOKING_FROM: 'zapys@sladent.com',
  BOOKING_TO: 'clinic@example.com',
  EMAIL: { send: mock.fn(async () => {}) },
  ASSETS: { fetch: mock.fn(async () => new Response('asset')) },
});

function bookingRequest({ token, ip = '203.0.113.10', extra = {} } = {}) {
  const body = new FormData();
  body.set('name', 'Olena Koval');
  body.set('phone', '+380979351535');
  body.set('note', 'Потрібен огляд');
  body.set('lang', 'uk');
  if (token !== undefined) body.set('cf-turnstile-response', token);
  for (const [key, value] of Object.entries(extra)) body.set(key, value);
  const headers = { accept: 'application/json' };
  if (ip) headers['CF-Connecting-IP'] = ip;
  return new Request('https://sladent.com/api/booking', { method: 'POST', headers, body });
}

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json' } });
}

describe('booking Turnstile verification', () => {
  let originalFetch;

  beforeEach(() => {
    originalFetch = globalThis.fetch;
  });

  afterEach(() => {
    globalThis.fetch = originalFetch;
    mock.restoreAll();
  });

  it('accepts a valid token and sends the booking email', async () => {
    const env = envBase();
    let captured;
    globalThis.fetch = mock.fn(async (url, init) => {
      captured = { url: String(url), init };
      return jsonResponse({ success: true, action: 'booking', hostname: 'sladent.com' });
    });

    const response = await worker.fetch(bookingRequest({ token: 'valid-token' }), env);
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { ok: true, verify: false });
    assert.equal(env.EMAIL.send.mock.callCount(), 1);

    assert.equal(captured.url, SITEVERIFY);
    assert.equal(captured.init.method, 'POST');
    assert.equal(captured.init.headers['Content-Type'], 'application/x-www-form-urlencoded');
    assert.ok(captured.init.signal);
    const params = new URLSearchParams(captured.init.body);
    assert.equal(params.get('secret'), 'test-secret');
    assert.equal(params.get('response'), 'valid-token');
    assert.equal(params.get('remoteip'), '203.0.113.10');
  });

  it('rejects a missing token without calling siteverify or sending email', async () => {
    const env = envBase();
    globalThis.fetch = mock.fn(async () => {
      throw new Error('siteverify should not run');
    });

    const response = await worker.fetch(bookingRequest(), env);
    assert.equal(response.status, 403);
    assert.deepEqual(await response.json(), { ok: false, verify: true });
    assert.equal(env.EMAIL.send.mock.callCount(), 0);
    assert.equal(globalThis.fetch.mock.callCount(), 0);
  });

  it('rejects a failed siteverify result', async () => {
    const env = envBase();
    globalThis.fetch = mock.fn(async () => jsonResponse({ success: false, 'error-codes': ['invalid-input-response'] }));

    const response = await worker.fetch(bookingRequest({ token: 'bad-token' }), env);
    assert.equal(response.status, 403);
    assert.equal(env.EMAIL.send.mock.callCount(), 0);
  });

  it('rejects a token issued for the wrong action', async () => {
    const env = envBase();
    globalThis.fetch = mock.fn(async () => jsonResponse({ success: true, action: 'login', hostname: 'sladent.com' }));

    const response = await worker.fetch(bookingRequest({ token: 'valid-token' }), env);
    assert.equal(response.status, 403);
    assert.equal(env.EMAIL.send.mock.callCount(), 0);
  });

  it('rejects a token issued for a hostname outside the allowlist', async () => {
    const env = envBase();
    globalThis.fetch = mock.fn(async () => jsonResponse({ success: true, action: 'booking', hostname: 'evil.example' }));

    const response = await worker.fetch(bookingRequest({ token: 'valid-token' }), env);
    assert.equal(response.status, 403);
    assert.equal(env.EMAIL.send.mock.callCount(), 0);
  });

  it('fails closed when siteverify returns a non-2xx status', async () => {
    const env = envBase();
    globalThis.fetch = mock.fn(async () => new Response('nope', { status: 502 }));

    const response = await worker.fetch(bookingRequest({ token: 'valid-token' }), env);
    assert.equal(response.status, 403);
    assert.equal(env.EMAIL.send.mock.callCount(), 0);
  });

  it('fails closed when siteverify returns non-JSON', async () => {
    const env = envBase();
    globalThis.fetch = mock.fn(async () => new Response('<html>down</html>', { status: 200, headers: { 'content-type': 'text/html' } }));

    const response = await worker.fetch(bookingRequest({ token: 'valid-token' }), env);
    assert.equal(response.status, 403);
    assert.equal(env.EMAIL.send.mock.callCount(), 0);
  });

  it('fails closed when siteverify throws a network error', async () => {
    const env = envBase();
    globalThis.fetch = mock.fn(async () => {
      throw new Error('network down');
    });

    const response = await worker.fetch(bookingRequest({ token: 'valid-token' }), env);
    assert.equal(response.status, 403);
    assert.equal(env.EMAIL.send.mock.callCount(), 0);
  });

  it('fails closed when TURNSTILE_SECRET is missing', async () => {
    const env = envBase();
    delete env.TURNSTILE_SECRET;
    globalThis.fetch = mock.fn(async () => {
      throw new Error('siteverify should not run');
    });

    const response = await worker.fetch(bookingRequest({ token: 'valid-token' }), env);
    assert.equal(response.status, 403);
    assert.equal(globalThis.fetch.mock.callCount(), 0);
    assert.equal(env.EMAIL.send.mock.callCount(), 0);
  });

  it('rejects an oversized token', async () => {
    const env = envBase();
    globalThis.fetch = mock.fn(async () => {
      throw new Error('siteverify should not run');
    });

    const response = await worker.fetch(bookingRequest({ token: 'x'.repeat(2049) }), env);
    assert.equal(response.status, 403);
    assert.equal(globalThis.fetch.mock.callCount(), 0);
  });
});
