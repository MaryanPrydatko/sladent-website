const doc = document.documentElement;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const en = doc.lang === 'en';

const hdr = document.querySelector('.hdr');
const onScroll = () => hdr?.classList.toggle('is-scrolled', scrollY > 8);
addEventListener('scroll', onScroll, { passive: true });
onScroll();

const burger = document.querySelector<HTMLButtonElement>('.burger');
const mmenu = document.getElementById('mmenu');
if (burger && mmenu) {
  const set = (open: boolean) => {
    doc.classList.toggle('menu-open', open);
    mmenu.hidden = !open;
    burger.setAttribute('aria-expanded', String(open));
  };
  burger.addEventListener('click', () => set(mmenu.hidden === true));
  mmenu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => set(false)));
  addEventListener('keydown', (e) => { if (e.key === 'Escape') set(false); });
  addEventListener('resize', () => { if (innerWidth > 1100) set(false); });
}

const own = document.querySelector('[data-cta]');
if (own && 'IntersectionObserver' in window) {
  new IntersectionObserver(([e]) => doc.classList.toggle('show-bar', !e.isIntersecting && e.boundingClientRect.top < 0)).observe(own);
} else doc.classList.add('show-bar');
const bookingBox = document.querySelector('[data-booking]');
if (bookingBox && 'IntersectionObserver' in window) {
  new IntersectionObserver(([e]) => doc.classList.toggle('at-form', e.isIntersecting)).observe(bookingBox);
}

const HOURS: Record<number, [number, number]> = { 1: [540, 1200], 2: [540, 1200], 3: [540, 1200], 4: [540, 1200], 5: [540, 1200], 6: [600, 900] };
const DAY_UK = ['у неділю', 'у понеділок', 'у вівторок', 'у середу', 'у четвер', 'у пʼятницю', 'у суботу'];
const DAY_EN = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const hhmm = (m: number) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
const kyiv = () => {
  const p = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Kyiv', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date());
  const g = (t: string) => p.find((x) => x.type === t)!.value;
  return { day: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(g('weekday')), min: +g('hour') * 60 + +g('minute') };
};
const openNow = () => {
  const { day, min } = kyiv();
  const h = HOURS[day];
  if (h && min >= h[0] && min < h[1]) {
    const soon = h[1] - min <= 45;
    return { day, state: soon ? 'soon' : 'open', text: en ? (soon ? `Open, closing at ${hhmm(h[1])}` : `Open now, until ${hhmm(h[1])}`) : (soon ? `Відчинено ще до ${hhmm(h[1])}` : `Відчинено зараз, до ${hhmm(h[1])}`) };
  }
  if (h && min < h[0]) return { day, state: 'closed', text: en ? `Closed, opens today at ${hhmm(h[0])}` : `Зачинено, відчиняємо сьогодні о ${hhmm(h[0])}` };
  for (let i = 1; i <= 7; i++) {
    const d = (day + i) % 7;
    if (HOURS[d]) return { day, state: 'closed', text: en ? `Closed, opens ${i === 1 ? 'tomorrow' : DAY_EN[d]} at ${hhmm(HOURS[d][0])}` : `Зачинено, відчиняємо ${i === 1 ? 'завтра' : DAY_UK[d]} о ${hhmm(HOURS[d][0])}` };
  }
  return null;
};
const paint = () => {
  let s; try { s = openNow(); } catch { return; }
  if (!s) return;
  document.querySelectorAll<HTMLElement>('[data-status]').forEach((el) => { el.textContent = s.text; el.dataset.state = s.state; });
  document.querySelectorAll<HTMLElement>('[data-days]').forEach((el) => el.classList.toggle('is-today', el.dataset.days!.split(',').map(Number).includes(s.day)));
};
paint();
setInterval(paint, 60000);

document.querySelectorAll<HTMLElement>('.ba').forEach((ba) => {
  const input = ba.querySelector('input')!;
  let raf = 0, next = 50, dragging = false, pending = false, sx = 0, sy = 0;
  const apply = () => { raf = 0; ba.style.setProperty('--pos', `${next}%`); input.value = String(next); };
  const set = (v: number) => { next = Math.round(Math.max(0, Math.min(100, v)) * 10) / 10; if (!raf) raf = requestAnimationFrame(apply); };
  const at = (x: number) => { const r = ba.getBoundingClientRect(); return ((x - r.left) / r.width) * 100; };
  const grab = (e: PointerEvent) => { dragging = true; pending = false; try { ba.setPointerCapture(e.pointerId); } catch {} };
  ba.addEventListener('pointerdown', (e) => {
    if (e.button > 0) return;
    sx = e.clientX; sy = e.clientY;
    if (e.pointerType === 'mouse') { grab(e); set(at(e.clientX)); } else pending = true;
  });
  ba.addEventListener('pointermove', (e) => {
    if (pending) { const dx = Math.abs(e.clientX - sx), dy = Math.abs(e.clientY - sy); if (dx > 6 && dx > dy) grab(e); else if (dy > 6) pending = false; }
    if (dragging) set(at(e.clientX));
  });
  ba.addEventListener('pointerup', (e) => { if (pending) set(at(e.clientX)); pending = false; dragging = false; });
  ['pointercancel', 'lostpointercapture'].forEach((t) => ba.addEventListener(t, () => { pending = false; dragging = false; }));
  input.addEventListener('input', () => set(+input.value));
  set(+input.value);
});

document.querySelectorAll<HTMLElement>('[data-row]').forEach((wrap) => {
  const row = wrap.querySelector<HTMLElement>('[data-track]');
  const [prev, next] = wrap.querySelectorAll<HTMLButtonElement>('[data-prev], [data-next]');
  if (!row || !prev || !next) return;
  const step = () => (row.firstElementChild?.getBoundingClientRect().width || 300) + 16;
  const sync = () => { const half = step() / 2; prev.disabled = row.scrollLeft < half; next.disabled = row.scrollLeft + row.clientWidth > row.scrollWidth - half; };
  prev.addEventListener('click', () => row.scrollBy({ left: -step(), behavior: reduce ? 'auto' : 'smooth' }));
  next.addEventListener('click', () => row.scrollBy({ left: step(), behavior: reduce ? 'auto' : 'smooth' }));
  row.addEventListener('scroll', sync, { passive: true });
  addEventListener('resize', sync);
  sync();
});

if (!reduce && 'IntersectionObserver' in window) {
  const vio = new IntersectionObserver((es) => es.forEach((e) => { const v = e.target as HTMLVideoElement; if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }), { threshold: 0.2 });
  document.querySelectorAll<HTMLVideoElement>('video[data-loop]').forEach((v) => { v.muted = true; vio.observe(v); });
}


type TurnstileApi = {
  render: (container: HTMLElement, options: { sitekey: string; action: string; language?: string; theme?: string; size?: string; 'error-callback'?: () => boolean }) => string;
  reset: (widgetId: string) => void;
  getResponse: (widgetId: string) => string | undefined;
};
const turnstileWindow = window as Window & { turnstile?: TurnstileApi };

const loadTurnstile = () => new Promise<TurnstileApi>((resolve, reject) => {
  if (turnstileWindow.turnstile) return resolve(turnstileWindow.turnstile);
  const ready = () => turnstileWindow.turnstile ? resolve(turnstileWindow.turnstile) : reject(new Error('turnstile'));
  const existing = document.querySelector<HTMLScriptElement>('script[src^="https://challenges.cloudflare.com/turnstile/v0/api.js"]');
  if (existing) {
    existing.addEventListener('load', ready, { once: true });
    existing.addEventListener('error', () => reject(new Error('turnstile')), { once: true });
    return;
  }
  const script = document.createElement('script');
  script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
  script.async = true;
  script.addEventListener('load', ready, { once: true });
  script.addEventListener('error', () => reject(new Error('turnstile')), { once: true });
  document.head.appendChild(script);
});

document.querySelectorAll<HTMLElement>('[data-booking]').forEach((box) => {
  const form = box.querySelector('form')!;
  const done = box.querySelector<HTMLElement>('[data-done]')!;
  const fail = box.querySelector<HTMLElement>('[data-fail]')!;
  const verifyFail = box.querySelector<HTMLElement>('[data-verify-fail]')!;
  const btn = form.querySelector<HTMLButtonElement>('button[type="submit"]')!;
  const mount = form.querySelector<HTMLElement>('[data-turnstile]');
  let widgetId: string | undefined;
  form.querySelector<HTMLInputElement>('[name="t"]')!.value = String(Date.now());
  btn.addEventListener('click', () => form.classList.add('tried'));
  if (mount?.dataset.sitekey) {
    loadTurnstile().then((turnstile) => {
      widgetId = turnstile.render(mount, {
        sitekey: mount.dataset.sitekey!,
        action: mount.dataset.action || 'booking',
        language: mount.dataset.language,
        theme: 'light',
        size: 'flexible',
        'error-callback': () => true,
      });
    }).catch(() => {});
  }
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    fail.hidden = true;
    verifyFail.hidden = true;
    btn.disabled = true;
    try {
      const token = widgetId !== undefined ? turnstileWindow.turnstile?.getResponse(widgetId) : '';
      if (!token) {
        verifyFail.hidden = false;
        throw new Error('verify');
      }
      const r = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { accept: 'application/json' } });
      if (r.status === 403) {
        verifyFail.hidden = false;
        throw new Error('verify');
      }
      if (!r.ok) throw new Error(String(r.status));
      form.hidden = true;
      done.hidden = false;
      done.focus();
    } catch {
      if (fail.hidden && verifyFail.hidden) fail.hidden = false;
      btn.disabled = false;
    } finally {
      if (widgetId !== undefined) turnstileWindow.turnstile?.reset(widgetId);
    }
  });
});
