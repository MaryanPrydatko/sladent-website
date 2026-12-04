import { ORIGIN, PHONE_SHOWN, EMAIL, IG, MAPS_PLACE, RATING, t } from '../lib/site';

const page = (lang: 'uk' | 'en', p: string) => ORIGIN + (lang === 'en' ? '/en/' : '/') + p;

const text = `# Sladent, Стоматологія родини Придатко

> Family dental clinic in Ternopil, Ukraine, open since 2008 and run by the Prydatko family of dentists. Adults and children from age three. ${t.en.addr1}, ${t.en.addr2}. Phone ${PHONE_SHOWN}. Weekdays 9:00 to 20:00, Saturday 10:00 to 15:00, Sunday closed. Rated ${RATING.en} on Google from ${RATING.count} reviews.

The site is in Ukrainian (main) and English. Root canals are treated under a dental microscope. Other treatments: implants (one tooth to a full arch on four or six implants), crowns and veneers, oral surgery including wisdom teeth, whitening, orthodontics, children's dentistry, gum care and hygiene. Booking is by phone or the request form on the contact page; the administrator calls back.

## Українською

- [Головна](${page('uk', '')}): клініка, послуги, лікування під мікроскопом, лікарі, відгуки
- [Послуги](${page('uk', 'services/')}): усі види лікування і що до них входить
- [Лікарі та команда](${page('uk', 'team/')}): лікарі родини Придатко та їхні колеги
- [Про клініку](${page('uk', 'about/')}): історія з 2008 року
- [Відгуки](${page('uk', 'reviews/')}): відгуки пацієнтів з Google
- [Контакти і запис](${page('uk', 'contact/')}): телефон, адреса, графік, форма запису, часті питання

## English

- [Home](${page('en', '')}): the clinic, treatments, the microscope, doctors, reviews
- [Services](${page('en', 'services/')}): every treatment and what it includes
- [Doctors and team](${page('en', 'team/')}): the Prydatko family doctors and colleagues
- [About](${page('en', 'about/')}): the clinic's story since 2008
- [Reviews](${page('en', 'reviews/')}): patient reviews from Google
- [Contact and booking](${page('en', 'contact/')}): phone, address, hours, booking form, common questions

## Optional

- [Full text](${ORIGIN}/llms-full.txt): services, doctors, hours, questions and reviews in one file, Ukrainian and English
- [Games and cartoons for kids](${ORIGIN}/kids/)
- [Google Maps](${MAPS_PLACE})
- [Instagram](${IG})
- Email: ${EMAIL}
`;

export const GET = () => new Response(text, { headers: { 'content-type': 'text/plain; charset=utf-8' } });
