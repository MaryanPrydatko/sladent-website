import { verifyTurnstile } from './turnstile.js';

const MIN_MS = 3000;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname !== '/api/booking') return env.ASSETS.fetch(request);
    if (request.method !== 'POST') return new Response('Method not allowed', { status: 405, headers: { allow: 'POST' } });

    const origin = request.headers.get('origin');
    if (origin && origin !== url.origin) return new Response('Forbidden', { status: 403 });

    const js = (request.headers.get('accept') || '').includes('application/json');
    let f, en = false;
    try { f = await request.formData(); } catch { return reply(400); }
    const get = (k) => String(f.get(k) ?? '').trim();
    en = get('lang') === 'en';

    const verified = await verifyTurnstile(request, env, f.get('cf-turnstile-response'));
    if (!verified) return reply(403);

    const name = get('name').slice(0, 80);
    const phone = get('phone').slice(0, 30);
    const note = get('note').slice(0, 1000);

    // Honeypot filled or posted under MIN_MS: answer as if sent, send nothing
    const t = Number(get('t'));
    if (get('website') || (t && Date.now() - t < MIN_MS)) return reply(200);
    if (name.length < 2 || phone.replace(/\D/g, '').length < 9) return reply(400);

    const when = new Intl.DateTimeFormat('uk-UA', { timeZone: 'Europe/Kyiv', dateStyle: 'short', timeStyle: 'short' }).format(new Date());
    const text = [
      `Імʼя: ${name}`,
      `Телефон: ${phone}`,
      `Коментар: ${note || '(немає)'}`,
      '',
      `Надіслано ${when} з ${en ? 'англійської' : 'української'} версії сайту sladent.com.`,
    ].join('\n');

    try {
      await env.EMAIL.send({
        from: { email: env.BOOKING_FROM, name: 'Сайт Sladent' },
        to: env.BOOKING_TO.split(',').map((s) => s.trim()).filter(Boolean),
        subject: `Заявка на прийом: ${name}, ${phone}`,
        text,
      });
    } catch (e) {
      console.error('booking send failed', e?.code || e?.message);
      return reply(502);
    }
    return reply(200);

    // Without JavaScript the form posts normally, so answer with the contact page and its message shown
    async function reply(status) {
      const ok = status === 200;
      if (js) return Response.json({ ok, verify: status === 403 }, { status });
      const page = await env.ASSETS.fetch(new URL(en ? '/en/contact/' : '/contact/', url.origin));
      const failSel = status === 403 ? '[data-verify-fail]' : '[data-fail]';
      const rw = new HTMLRewriter().on(ok ? '[data-done]' : failSel, { element: (el) => el.removeAttribute('hidden') });
      if (ok) rw.on('[data-booking] form', { element: (el) => el.setAttribute('hidden', '') });
      return rw.transform(new Response(page.body, { status, headers: page.headers }));
    }
  },
};
