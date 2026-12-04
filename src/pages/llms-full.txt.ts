import { ORIGIN, PHONE_SHOWN, EMAIL, MAPS_PLACE, RATING, DOCTORS, STAFF, FAQ, REVIEWS, t, type Lang } from '../lib/site';
import { services } from '../lib/services';

const link = (s: string) => s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, a, h) => `${a} (${h.startsWith('/') ? ORIGIN + h : h})`);

const L = {
  uk: {
    title: 'Українською', about: 'Про клініку', contact: 'Контакти і запис', hours: 'Графік', svc: 'Послуги', docs: 'Лікарі', team: 'Команда', faq: 'Часті питання', rev: 'Відгуки пацієнтів з Google',
    intro: 'Sladent, стоматологія родини Придатко, працює в Тернополі з 2008 року. Клініку заснувала родина лікарів Придатко, і вона досі працює тут щодня. Лікуємо дорослих і дітей з трьох років. Канали лікуємо під стоматологічним мікроскопом.',
    phone: 'Телефон', address: 'Адреса', mail: 'Пошта', map: 'Карта', book: 'Форма запису (адміністратор передзвонить)', rating: `Рейтинг на Google: ${RATING.uk} з 5, ${RATING.count} відгуки.`,
    page: ORIGIN + '/',
  },
  en: {
    title: 'English', about: 'About', contact: 'Contact and booking', hours: 'Hours', svc: 'Services', docs: 'Doctors', team: 'Team', faq: 'Common questions', rev: 'Patient reviews from Google (translated)',
    intro: 'Sladent, Prydatko Family Dentistry, has been open in Ternopil since 2008. The Prydatko family of dentists founded the clinic and still works here every day. We treat adults, and children from age three. Root canals are treated under a dental microscope.',
    phone: 'Phone', address: 'Address', mail: 'Email', map: 'Map', book: 'Booking form (the administrator calls back)', rating: `Google rating: ${RATING.en} out of 5 from ${RATING.count} reviews.`,
    page: ORIGIN + '/en/',
  },
};

const part = (lang: Lang) => {
  const l = L[lang], T = t[lang];
  const svc = services(lang).map((s) => [
    `#### ${s.a} ${s.em}`, '', s.lead, '', ...s.items.map(([b, r]) => `- ${b}${r ? ' ' + r : ''}`), '', `${l.page}services/#${s.id}`,
  ].join('\n'));
  return [
    `## ${l.title}`, '',
    `### ${l.about}`, '', l.intro, '', l.rating, '',
    `### ${l.contact}`, '',
    `- ${l.phone}: ${PHONE_SHOWN}`, `- ${l.address}: ${T.addr1}, ${T.addr2}`, `- ${l.mail}: ${EMAIL}`, `- ${l.map}: ${MAPS_PLACE}`, `- ${l.book}: ${l.page}contact/`, '',
    `### ${l.hours}`, '', ...T.hours.map(([, d, h]) => `- ${d}: ${h}`), '',
    `### ${l.svc}`, '', svc.join('\n\n'), '',
    `### ${l.docs}`, '', ...DOCTORS.map((d) => `- ${d[lang][0]}, ${d[lang][1]}${d[lang][2] ? '. ' + d[lang][2] : ''}`), '',
    `### ${l.team}`, '', ...STAFF.map((p) => `- ${p[lang][0]}, ${p[lang][1]}`), '',
    `### ${l.faq}`, '', ...FAQ[lang].map(([q, a]) => `**${q}**\n${link(a)}\n`), '',
    `### ${l.rev}`, '', ...REVIEWS.map((r) => `> ${r[lang][1]}\n> ${r[lang][0]}\n`),
  ].join('\n');
};

const text = `# Sladent, Стоматологія родини Придатко\n\n> Family dental clinic in Ternopil, Ukraine, since 2008. ${ORIGIN}\n\n${part('uk')}\n\n${part('en')}\n`;

export const GET = () => new Response(text, { headers: { 'content-type': 'text/plain; charset=utf-8' } });
