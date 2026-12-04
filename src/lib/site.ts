import { services } from './services';

export type Lang = 'uk' | 'en';

export const ORIGIN = 'https://sladent.com';
export const PHONE = '+380979351535';
export const PHONE_SHOWN = '+380 97 935 15 35';
export const EMAIL = 'sladent8@gmail.com';
export const IG = 'https://www.instagram.com/sladent_dentistry_ternopil/';
export const MAPS = 'https://www.google.com/maps/search/?api=1&query=%D0%BF%D1%80%D0%BE%D1%81%D0%BF.+%D0%97%D0%BB%D1%83%D0%BA%D0%B8+8+%D0%A2%D0%B5%D1%80%D0%BD%D0%BE%D0%BF%D1%96%D0%BB%D1%8C';
export const MAPS_ROUTE = 'https://www.google.com/maps/dir/?api=1&destination=49.560683,25.618281';
export const MAPS_PLACE = 'https://maps.google.com/?cid=6584429939436552178';
export const RATING = { uk: '4,8', en: '4.8', count: 94 };

export const PAGES = ['', 'services/', 'team/', 'about/', 'reviews/', 'contact/'] as const;
export type Page = (typeof PAGES)[number];

export const path = (lang: Lang, page: string) => (lang === 'en' ? '/en/' : '/') + page;
export const BOOK = (lang: Lang) => path(lang, 'contact/') + '#booking-form';

export const t = {
  uk: {
    brandSub: 'Стоматологія родини Придатко',
    nav: [['services/', 'Послуги'], ['team/', 'Лікарі'], ['about/', 'Про клініку'], ['reviews/', 'Відгуки'], ['contact/', 'Контакти']],
    home: 'Головна',
    book: 'Записатися',
    bookLong: 'Записатися на прийом',
    call: 'Подзвонити',
    menu: 'Меню',
    close: 'Закрити',
    other: 'EN',
    otherLabel: 'English version',
    skip: 'Перейти до змісту',
    addr1: 'просп. Злуки, 8',
    addr2: 'Тернопіль, 46010',
    city: 'Тернопіль',
    hours: [['1,2,3,4,5', 'Будні', 'з 9:00 до 20:00'], ['6', 'Субота', 'з 10:00 до 15:00'], ['0', 'Неділя', 'вихідний']],
    footerLead: 'Сімейна стоматологія в Тернополі з 2008 року.',
    fPages: 'Сторінки', fContact: 'Контакти', fHours: 'Графік', fKids: 'Ігри та мультики для дітей',
    copy: '© 2026 Sladent. Стоматологія родини Придатко',
    madeBy: 'Сайт зробив Марʼян Придатко',
    quick: 'Швидкі дії', mainNav: 'Основна навігація',
  },
  en: {
    brandSub: 'Prydatko Family Dentistry',
    nav: [['services/', 'Services'], ['team/', 'Doctors'], ['about/', 'About'], ['reviews/', 'Reviews'], ['contact/', 'Contact']],
    home: 'Home',
    book: 'Book',
    bookLong: 'Book an appointment',
    call: 'Call us',
    menu: 'Menu',
    close: 'Close',
    other: 'UA',
    otherLabel: 'Українська версія',
    skip: 'Skip to content',
    addr1: '8 Zluky Avenue',
    addr2: 'Ternopil 46010, Ukraine',
    city: 'Ternopil',
    hours: [['1,2,3,4,5', 'Weekdays', '9:00 to 20:00'], ['6', 'Saturday', '10:00 to 15:00'], ['0', 'Sunday', 'closed']],
    footerLead: 'Family dentistry in Ternopil since 2008.',
    fPages: 'Pages', fContact: 'Contact', fHours: 'Hours', fKids: 'Games and cartoons for kids',
    copy: '© 2026 Sladent. Prydatko Family Dentistry',
    madeBy: 'Site by Maryan Prydatko',
    quick: 'Quick actions', mainNav: 'Main navigation',
  },
} as const;

// Real Google reviews: keep the wording as the patient wrote it
export const REVIEWS = [
  { id: 'oleh', uk: ['Олег Б.', 'Послугами лікаря-стоматолога Придатка Ярослава Григоровича користуюся з 90-х років. За стоматологічною усмішкою завжди повертатимуся в клініку SLADENT.'], en: ['Oleh B.', 'I have been a patient of Dr. Yaroslav Prydatko since the 1990s. For a dentist I will always come back to SLADENT.'] },
  { id: 'tati', uk: ['Tati B.', 'Перевірено всією сімʼєю вже впродовж не одного десятка років. Щира рекомендація!'], en: ['Tati B.', 'Trusted by our whole family for more than a decade. Sincerely recommend.'] },
  { id: 'sviatoslav', uk: ['Святослав Б.', 'Сподобався зручний графік роботи (приймають до 20:00) і те що не потрібно чекати декілька тижнів своєї черги на прийом (очікування 1-2 дні).'], en: ['Sviatoslav B.', 'I liked the convenient hours (they see patients until 8 pm) and that you don’t wait weeks for an appointment (1 to 2 days).'] },
  { id: 'ivan', uk: ['Іван М.', 'Лікували сьогодні зуб 4-річному сину, щиро дякуємо лікарю Софії Романівні та асистенту, за професійну роботу та гарний настрій!'], en: ['Ivan M.', 'Today they treated a tooth for our 4-year-old son. Many thanks to Dr. Sofiia Romanivna and the assistant for the professional work and the good mood!'] },
  { id: 'valia', uk: ['Valia S.', 'Вже коло 10 років всією сім\'єю відвідуємо цю стоматологію. Задоволені всім! Ціна відповідає якості.'], en: ['Valia S.', 'Our whole family has been coming here for about 10 years. We are happy with everything. The price matches the quality.'] },
  { id: 'svitlana-r', uk: ['Світлана Р.', 'Лікар все детально пояснює, працює дуже акуратно і викликає повну довіру.'], en: ['Svitlana R.', 'The doctor explains everything in detail, works very carefully and earns complete trust.'] },
  { id: 'yana', uk: ['Yana D.', 'Робила там 8 зубів, 4 з яких без анестезії. Після лікування порадили як краще доглядати за моїми зубами.'], en: ['Yana D.', 'I had 8 teeth done there, 4 of them without anaesthesia. Afterwards they advised me how to look after my teeth.'] },
  { id: 'yelyzaveta', uk: ['Єлизавета Н.', 'Як завжди, професійне ведення клієнтів, особистий підхід і якісне надання послуг. Обслуговуємося всією сім\'єю більше 10 років.'], en: ['Yelyzaveta N.', 'As always, professional care, a personal approach and quality work. Our whole family has been coming here for more than 10 years.'] },
  { id: 'implant', uk: ['Пацієнт після імплантації', 'Перед імплантацією трохи хвилювався, але завдяки вашому досвіду, чіткості та злагодженій роботі все пройшло спокійно й значно легше, ніж я очікував.'], en: ['Implant patient', 'I was a little nervous before the implant, but thanks to your experience and well-coordinated work it went calmly and much easier than I expected.'] },
  { id: 'yuliia-ch', uk: ['Юлія Ч.', 'Світлана Карлівна прекрасний лікар, з великим досвідом роботи, професіонал своєї справи.'], en: ['Yuliia Ch.', 'Svitlana Karlivna is a wonderful doctor with great experience, a true professional.'] },
  { id: 'sergii', uk: ['Sergii K.', 'Відбілював зуби в стоматології SlaDent, і все пройшло чудово! Результат просто відмінний.'], en: ['Sergii K.', 'I had my teeth whitened at SlaDent and it went great. The result is excellent.'] },
  { id: 'liudmyla', uk: ['Людмила К.', 'Професійні лікарі та привітний персонал. Ірина Василівна чудовий лікар!'], en: ['Liudmyla K.', 'Professional doctors and friendly staff. Iryna Vasylivna is a wonderful doctor!'] },
  { id: 'liuba', uk: ['Люба П.', 'Ходжу в стоматологію Сладент вже 5 років і раджу своїм друзям і рідним.'], en: ['Liuba P.', 'I have been coming to Sladent for 5 years and recommend it to my friends and family.'] },
  { id: 'viktor', uk: ['Віктор М.', 'Гарна клініка. Привітний персонал, досвідчені фахівці, приємна атмосфера, ціни адекватні.'], en: ['Viktor M.', 'A good clinic. Friendly staff, experienced specialists, a pleasant atmosphere and fair prices.'] },
  { id: 'maksym-t', uk: ['Максим Т.', 'Після тривалого перебування в полоні я повернувся додому і почав відновлювати життя з нуля. Саме тут я отримав не просто якісне лікування, а справжню турботу та розуміння. Окрема величезна подяка лікарю Придатку Ярославу Григоровичу за високий професіоналізм, уважність і людське ставлення. Команда лікарів - це люди з великим серцем і золотими руками.'], en: ['Maksym T.', 'After a long time in captivity I came home and started rebuilding my life from scratch. Here I got not just good treatment but real care and understanding. A special, huge thank you to Dr. Yaroslav Prydatko for his professionalism, attentiveness and humane attitude. The doctors here are people with big hearts and golden hands.'] },
] as const;
export type ReviewId = (typeof REVIEWS)[number]['id'];
export const review = (id: ReviewId, lang: Lang) => {
  const r = REVIEWS.find((x) => x.id === id)!;
  return { name: r[lang][0], text: r[lang][1] };
};

export const DOCTORS = [
  { file: 'yaroslav-prydatko', uk: ['Ярослав Григорович Придатко', 'Засновник і головний лікар', 'Лікує зуби, ставить коронки і протези, робить естетичні реставрації.'], en: ['Dr. Yaroslav Prydatko', 'Founder and head doctor', 'Fillings, crowns, dentures and aesthetic restorations.'], quote: 'oleh' },
  { file: 'yurii-prydatko', uk: ['Юрій Ярославович Придатко', 'Хірург-імплантолог', 'Ставить імпланти, нарощує кістку, робить синус-ліфтинг.'], en: ['Dr. Yurii Prydatko', 'Implant surgeon', 'Implants, bone grafting and sinus lift.'], quote: null },
  { file: 'svitlana-prydatko', uk: ['Світлана Карлівна Придатко', 'Лікар-стоматолог', 'Лікує дорослих і дітей.'], en: ['Dr. Svitlana Prydatko', 'Dentist', 'Treats adults and children.'], quote: 'yuliia-ch' },
  { file: 'khrystyna-prydatko', uk: ['Христина Сергіївна Придатко', 'Лікар-стоматолог', ''], en: ['Dr. Khrystyna Prydatko', 'Dentist', ''], quote: null },
  { file: 'iryna-hlova', uk: ['Ірина Іванівна Глова', 'Лікар-ортодонт', 'Брекети, елайнери, прикус у дітей і дорослих.'], en: ['Dr. Iryna Hlova', 'Orthodontist', 'Braces, aligners, bite correction for children and adults.'], quote: null },
  { file: 'iryna-vasylivna', uk: ['Ірина Василівна Вонс', 'Лікар-стоматолог', ''], en: ['Dr. Iryna Vons', 'Dentist', ''], quote: 'liudmyla' },
  { file: 'sofiia-hapii', uk: ['Софія Романівна Гапій', 'Лікар-стоматолог', 'Лікує дорослих і маленьких дітей.'], en: ['Dr. Sofiia Hapii', 'Dentist', 'Treats adults and young children.'], quote: 'ivan' },
] as const;

export const STAFF = [
  { file: 'nataliia-admin', uk: ['Наталія Сергіївна', 'Адміністратор'], en: ['Nataliia Serhiivna', 'Administrator'] },
  { file: 'liubov-shvarchovska', uk: ['Любов Шварчовська', 'Медсестра'], en: ['Liubov Shvarchovska', 'Nurse'] },
  { file: 'olesia', uk: ['Олеся', 'Асистент лікаря'], en: ['Olesia', 'Dental assistant'] },
  { file: 'sofiia-assistant', uk: ['Софія', 'Асистент лікаря'], en: ['Sofiia', 'Dental assistant'] },
  { file: 'yuliia', uk: ['Юлія', 'Асистент лікаря'], en: ['Yuliia', 'Dental assistant'] },
] as const;

export const dentistSchema = {
  '@context': 'https://schema.org', '@type': 'Dentist',
  name: 'Sladent, Стоматологія родини Придатко', alternateName: 'Стоматологія Родини Придатко',
  url: ORIGIN + '/', logo: ORIGIN + '/images/logo.png', image: ORIGIN + '/images/photos/team-sofa.jpg',
  telephone: PHONE, email: EMAIL, priceRange: '$$', foundingDate: '2008-09-23', currenciesAccepted: 'UAH',
  address: { '@type': 'PostalAddress', streetAddress: 'просп. Злуки, 8', addressLocality: 'Тернопіль', addressRegion: 'Тернопільська область', postalCode: '46010', addressCountry: 'UA' },
  geo: { '@type': 'GeoCoordinates', latitude: 49.560683, longitude: 25.618281 },
  hasMap: MAPS_PLACE,
  openingHoursSpecification: [
    { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '09:00', closes: '20:00' },
    { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Saturday', opens: '10:00', closes: '15:00' },
  ],
  areaServed: { '@type': 'City', name: 'Тернопіль' },
  medicalSpecialty: ['Dentistry', 'Orthodontics', 'PediatricDentistry', 'Implantology', 'Prosthodontics'],
  aggregateRating: { '@type': 'AggregateRating', ratingValue: RATING.en, bestRating: '5', ratingCount: String(RATING.count) },
  sameAs: [IG, MAPS_PLACE],
  knowsLanguage: ['uk', 'en'],
  hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Послуги', itemListElement: services('uk').map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: `${s.a} ${s.em}`.replace(':', ''), url: `${ORIGIN}/services/#${s.id}` } })) },
  employee: DOCTORS.map((d) => ({ '@type': 'Person', name: d.uk[0], jobTitle: d.uk[1], image: `${ORIGIN}/images/team/${d.file}.jpg` })),
};

export const FAQ = {
  uk: [
    ['Чи приймаєте ви нових пацієнтів?', 'Так. Запишіться за телефоном +380 97 935 15 35, через [форму на сайті](/contact/#booking-form) або в клініці. Перший прийом починається з огляду.'],
    ['Чи лікуєте дітей?', 'Так, з трьох років. Поки ви чекаєте, дитина може погратися в [наші ігри або подивитися мультик](/kids/).'],
    ['Скільки триває прийом?', 'Огляд займає до 45 хвилин, професійна чистка близько години, імплантація чи протезування до 3 годин.'],
    ['Як можна оплатити?', 'Готівкою, банківською карткою (Visa, Mastercard) або переказом.'],
    ['Чи є паркування?', 'Так, біля клініки є безкоштовна парковка для пацієнтів. Сюди зручно доїхати і громадським транспортом.'],
    ['Що взяти на перший прийом?', 'Документ, що посвідчує особу, і медичну картку, якщо вона є. Якщо маєте знімки чи висновки інших лікарів, візьміть їх теж.'],
  ],
  en: [
    ['Do you take new patients?', 'Yes. Book by phone at +380 97 935 15 35, through the [form on this site](/en/contact/#booking-form) or at the clinic. Your first visit starts with a check-up.'],
    ['Do you treat children?', 'Yes, from age three. While you wait, your child can play [our games or watch a cartoon](/kids/).'],
    ['How long does a visit take?', 'A check-up takes up to 45 minutes, a professional cleaning about an hour, implants or prosthetics up to 3 hours.'],
    ['How can I pay?', 'Cash, bank card (Visa, Mastercard) or bank transfer.'],
    ['Is there parking?', 'Yes, there is free parking for patients next to the clinic. It is also easy to reach by public transport.'],
    ['What should I bring to my first visit?', 'An ID and your medical record if you have one. If you have X-rays or reports from other doctors, bring them too.'],
  ],
} as const;

export const faqSchema = (lang: Lang) => ({
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: FAQ[lang].map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1') } })),
});
