const SITEVERIFY = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';
const EXPECTED_ACTION = 'booking';

export function expectedHostnames(env) {
  return new Set(
    String(env.TURNSTILE_HOSTNAMES ?? '')
      .split(',')
      .map((hostname) => hostname.trim())
      .filter(Boolean),
  );
}

export async function verifyTurnstile(request, env, token) {
  const secret = env.TURNSTILE_SECRET;
  const hostnames = expectedHostnames(env);
  if (typeof token !== 'string' || token.length === 0 || token.length > 2048) return false;
  if (typeof secret !== 'string' || secret.length === 0 || hostnames.size === 0) return false;

  const body = new URLSearchParams({ secret, response: token });
  const remoteip = request.headers.get('CF-Connecting-IP');
  if (remoteip) body.set('remoteip', remoteip);

  let result;
  try {
    const response = await fetch(SITEVERIFY, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      signal: AbortSignal.timeout(10_000),
      body,
    });
    if (!response.ok) throw new Error(`siteverify ${response.status}`);
    result = await response.json();
  } catch {
    return false;
  }

  return result?.success === true && result.action === EXPECTED_ACTION && hostnames.has(result.hostname);
}
