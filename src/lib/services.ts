import type { Lang, ReviewId } from './site';

export interface Media { src: string; w: number; h: number; alt: string; video?: string; ratio?: string; pos?: string }
export interface Svc { id: string; a: string; em: string; lead: string; items: [string, string][]; media: Media; quote?: ReviewId; cta?: string; kids?: boolean }

export const services = (lang: Lang): Svc[] => {
  const x = (uk: string, en: string) => (lang === 'uk' ? uk : en);
  return [
    {
      id: 'implants', a: x('Імплантація', 'Dental'), em: x('зубів', 'implants'),
      lead: x('Імпланти замінюють втрачені зуби: від одного зуба до всього ряду. Імплантацією займається хірург Юрій Ярославович Придатко.', 'Implants replace missing teeth, from one tooth to a full arch. Implant surgery is done by Dr. Yurii Prydatko.'),
      items: [
        [x('Один імплант', 'A single implant'), x('замість одного втраченого зуба', 'for one missing tooth')],
        [x('Кілька імплантів', 'Several implants'), x('коли бракує кількох зубів поспіль', 'when a few teeth in a row are missing')],
        [x('Весь ряд на чотирьох або шести імплантах', 'A full arch on four or six implants'), x('коли зубів майже не залишилось', 'when few teeth remain')],
        [x('Кісткова пластика і синус-ліфтинг', 'Bone grafting and sinus lift'), x('коли для імпланта бракує кістки', 'when there is not enough bone')],
      ],
      media: { src: '/images/photos/case-allon6-xray.jpg', w: 900, h: 1200, ratio: '4 / 5', alt: x('Рентгенівський знімок: весь ряд зубів на шести імплантах', 'An X-ray of a full arch on six implants') },
      quote: 'implant',
    },
    {
      id: 'prosthetics', a: x('Ортопедія:', 'Crowns'), em: x('коронки і вініри', 'and veneers'),
      lead: x('Повертаємо зубам форму, колір і функцію: коронки, вініри, мости і протези, зокрема на імплантах. Підбираємо так, щоб нові зуби не відрізнялись від своїх.', 'We bring back the shape, colour and function of teeth: crowns, veneers, bridges and dentures, including on implants. We match them so new teeth look like your own.'),
      items: [
        [x('Цирконієві коронки', 'Zirconia crowns'), x('замість старих коронок або на зруйнований зуб', 'to replace old crowns or cover a broken tooth')],
        [x('Вініри', 'Veneers'), x('щоб змінити форму й колір передніх зубів', 'to change the shape and colour of front teeth')],
        [x('Мости', 'Bridges'), x('коли бракує одного-двох зубів', 'when one or two teeth are missing')],
        [x('Коронки і протези на імплантах', 'Crowns and dentures on implants'), x('після імплантації', 'after implant surgery')],
        [x('Знімні протези', 'Removable dentures'), x('коли зубів залишилось мало', 'when few teeth remain')],
      ],
      media: { src: '/images/photos/case-crowns.jpg', w: 1000, h: 790, ratio: '5 / 4', alt: x('Коронки на гіпсовій моделі щелепи', 'Crowns on a plaster model of the jaw') },
    },
    {
      id: 'cosmetic', a: x('Естетика', 'Aesthetics'), em: x('і відбілювання', 'and whitening'),
      lead: x('Світліші зуби і рівний колір. Підбираємо так, щоб результат виглядав природно.', 'Whiter teeth and an even colour. We match everything so the result looks natural.'),
      items: [
        [x('Відбілювання Magic Smile', 'Magic Smile whitening'), x('за одну процедуру', 'in one visit')],
        [x('Художня реставрація', 'Aesthetic restorations'), x('старі пломби замінюємо на непомітні', 'old fillings replaced with invisible ones')],
      ],
      media: { src: '/images/photos/case-zirconia.jpg', w: 1000, h: 1000, ratio: '1 / 1', alt: x('Усмішка після заміни коронок на цирконієві', 'A smile after old crowns were replaced with zirconia') },
      quote: 'sergii',
    },
    {
      id: 'general', a: x('Лікування', 'Treatment'), em: x('під мікроскопом', 'under a microscope'),
      lead: x('Лікуємо карієс і пульпіт, пломбуємо, відновлюємо зруйновані зуби. Канали лікуємо під стоматологічним мікроскопом: під збільшенням видно кожен канал і кожну тріщину, тому зуб частіше вдається зберегти.', 'We treat cavities and inflamed nerves, place fillings and rebuild broken teeth. Root canals are treated under a dental microscope: magnified, every canal and every crack is visible, so the tooth can more often be saved.'),
      items: [
        [x('Огляд і план лікування', 'A check-up and a treatment plan'), x('на першому прийомі', 'at your first visit')],
        [x('Лікування каналів під мікроскопом', 'Root canals under a microscope'), x('щоб зберегти зуб', 'to save the tooth')],
        [x('Лікування карієсу', 'Cavity treatment'), x('і пломби', 'and fillings')],
        [x('Відновлення форми зуба', 'Rebuilding a broken tooth'), x('після руйнування', 'after it has broken down')],
      ],
      media: { src: '/images/photos/microscope.jpg', w: 1080, h: 1350, ratio: '4 / 5', alt: x('Ярослав Григорович Придатко лікує зуб під стоматологічним мікроскопом, поруч асистентка', 'Dr. Yaroslav Prydatko treating a tooth under the dental microscope, with his assistant') },
      quote: 'maksym-t',
    },
    {
      id: 'surgery', a: x('Хірургія:', 'Oral'), em: x('видалення зубів', 'surgery'),
      lead: x('Видаляємо зуби, зокрема зуби мудрості, коли їх не врятувати або вони заважають. Перед видаленням робимо знімок і пояснюємо, як усе пройде.', 'We remove teeth, including wisdom teeth, when they cannot be saved or cause trouble. Before an extraction we take an X-ray and explain how it will go.'),
      items: [
        [x('Видалення зубів мудрості', 'Wisdom tooth removal'), x('коли вони болять або заважають сусіднім зубам', 'when they hurt or crowd the teeth next to them')],
        [x('Видалення зубів', 'Extractions'), x('коли зуб не врятувати', 'when a tooth cannot be saved')],
        [x('Підготовка до імплантації', 'Preparing for implants'), x('кісткова пластика і синус-ліфтинг', 'bone grafting and sinus lift')],
      ],
      media: { src: '/videos/surgery-poster.jpg', w: 720, h: 1280, video: '/videos/surgery.mp4', ratio: '4 / 5', alt: x('Лікарі Sladent під час операції', 'Sladent doctors during surgery') },
    },
    {
      id: 'orthodontics', a: x('Ортодонтія', 'Orthodontics'), em: x('для дітей і дорослих', 'for children and adults'),
      lead: x('Вирівнюємо зуби і виправляємо прикус. Лікування веде лікар-ортодонт Ірина Іванівна Глова.', 'We straighten teeth and correct bites. Treatment is led by orthodontist Dr. Iryna Hlova.'),
      items: [
        [x('Брекети', 'Braces'), x('для дітей і дорослих', 'for children and adults')],
        [x('Елайнери', 'Aligners'), x('прозорі капи замість брекетів', 'clear trays instead of braces')],
        [x('Ортодонтія для дітей', 'Early treatment for children'), x('коли прикус ще формується', 'while the bite is still forming')],
        [x('Ретейнери', 'Retainers'), x('щоб зуби залишились рівними після лікування', 'to keep teeth straight after treatment')],
      ],
      media: { src: '/images/team/iryna-hlova.jpg', w: 960, h: 1200, ratio: '4 / 5', alt: x('Ірина Іванівна Глова, лікар-ортодонт', 'Dr. Iryna Hlova, orthodontist') },
      cta: x('Записатися до ортодонта', 'Book with the orthodontist'),
    },
    {
      id: 'pediatric', a: x('Дитяча', 'Children’s'), em: x('стоматологія', 'dentistry'),
      lead: x('Лікуємо дітей з трьох років. Не поспішаємо: дитина має звикнути до лікаря, щоб наступного разу йти без страху.', 'We treat children from age three. We take our time so the child gets used to the doctor and comes back without fear.'),
      items: [
        [x('Перший огляд', 'A first check-up'), x('і знайомство з кабінетом', 'and a look around the room')],
        [x('Лікування молочних зубів', 'Treating baby teeth'), ''],
        [x('Герметизація фісур і фторування', 'Fissure sealants and fluoride'), x('для захисту від карієсу', 'against cavities')],
        [x('Вчимо чистити зуби', 'Brushing lessons'), x('в ігровій формі', 'as a game')],
      ],
      media: { src: '/kids/videos/visit-poster.jpg', w: 1280, h: 720, ratio: '16 / 11', alt: x('Кадр з мультика Sladent: Зубчик сміливо сидить у кріслі', 'A still from the Sladent cartoon: Zubchyk sits bravely in the chair') },
      quote: 'ivan', cta: x('Записати дитину', 'Book for a child'), kids: true,
    },
    {
      id: 'hygiene', a: x('Пародонтологія', 'Gum care'), em: x('і гігієна', 'and hygiene'),
      lead: x('Лікуємо ясна: від запалення і кровоточивості до пародонтиту. Регулярна професійна гігієна допомагає підтримувати здоров’я зубів і ясен та вчасно виявляти можливі проблеми. Рекомендуємо проходити її кожні 6 місяців.', 'We treat gums, from inflammation and bleeding to periodontitis. Regular professional hygiene helps keep teeth and gums healthy and catch possible problems early. We recommend it every 6 months.'),
      items: [
        [x('Лікування запалення ясен', 'Treating gum inflammation'), x('коли ясна кровоточать або набрякли', 'when gums bleed or are swollen')],
        [x('Лікування пародонтиту', 'Periodontitis treatment'), x('щоб зберегти зуби', 'to keep your teeth')],
        [x('Ультразвукове чищення', 'Ultrasonic cleaning'), x('від зубного каменю', 'to remove tartar')],
        [x('Чищення від нальоту', 'Stain and plaque removal'), x('і пігментації', '')],
        [x('Полірування і фторування', 'Polishing and fluoride'), x('емалі', '')],
      ],
      media: { src: '/images/photos/hygiene-tools.jpg', w: 686, h: 720, ratio: '1 / 1', alt: x('Стерильні інструменти на лотку перед прийомом', 'Sterile instruments laid out before a visit') },
      cta: x('Записатися на чистку', 'Book a cleaning'),
    },
  ];
};
