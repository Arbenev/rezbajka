export type Language = 'ru' | 'sr'

export const LANGUAGES: { code: Language; label: string }[] = [
  { code: 'ru', label: 'RU' },
  { code: 'sr', label: 'SR' },
]

type Metric = { label: string; value: string }
type CaseItem = { tag: string; title: string; description: string; metrics: Metric[] }
type ServiceItem = { title: string; description: string; points: string[] }
type ProcessStep = { number: string; title: string; description: string }
type Testimonial = { quote: string; name: string; role: string; initials: string }
type FaqItem = { question: string; answer: string }

export type Translation = {
  meta: { title: string; description: string }
  nav: { services: string; cases: string; process: string; testimonials: string; contact: string }
  header: { cta: string; openMenu: string; closeMenu: string }
  hero: { pill: string; headline1: string; headline2: string; subheadline: string; cta: string }
  techStack: { label: string }
  services: { badge: string; heading: string; subheading: string; items: ServiceItem[] }
  process: { badge: string; heading: string; subheading: string; steps: ProcessStep[] }
  cases: { badge: string; heading: string; subheading: string; items: CaseItem[] }
  testimonials: { badge: string; heading: string; items: Testimonial[] }
  faq: { badge: string; heading: string; items: FaqItem[] }
  finalCta: { heading: string; subheading: string; cta: string; note: string }
  footer: {
    description: string
    servicesLabel: string
    serviceLinks: string[]
    companyLabel: string
    companyLinks: string[]
    contactsLabel: string
    copyright: string
    location: string
  }
}

export const translations: Record<Language, Translation> = {
  ru: {
    meta: {
      title: 'Akround PR — автоматизация бизнеса на n8n и ИИ',
      description:
        'Akround PR — автоматизация бизнес-процессов на n8n и ИИ, интеграции и разработка сайтов на заказ для малого и среднего бизнеса в Сербии.',
    },
    nav: {
      services: 'Услуги',
      cases: 'Кейсы',
      process: 'Процесс',
      testimonials: 'Отзывы',
      contact: 'Контакты',
    },
    header: {
      cta: 'Обсудить проект',
      openMenu: 'Открыть меню',
      closeMenu: 'Закрыть меню',
    },
    hero: {
      pill: 'Доверяют владельцы бизнеса. Ценят их команды.',
      headline1: 'Ваши процессы.',
      headline2: 'Наша автоматизация.',
      subheadline:
        'Превращаем смелые идеи в автоматизацию на n8n и ИИ, которая не просто красиво выглядит — а экономит часы каждую неделю и ускоряет рост вашего бизнеса.',
      cta: 'Забронировать звонок на 15 минут',
    },
    techStack: { label: 'Технологии, с которыми мы работаем' },
    services: {
      badge: 'Услуги',
      heading: 'Всё, что нужно, чтобы бизнес работал без ручной рутины',
      subheading:
        'От разового n8n-сценария до полной автоматизации отдела — подбираем решение под масштаб и бюджет вашей компании.',
      items: [
        {
          title: 'Автоматизация процессов на n8n',
          description:
            'Убираем рутину из отдела продаж, бухгалтерии и операционки: заявки, документы, отчёты и уведомления работают сами.',
          points: ['Аудит и карта процессов', 'Сценарии в n8n под ключ', 'Мониторинг и поддержка 24/7'],
        },
        {
          title: 'ИИ-агенты и чат-боты',
          description:
            'Подключаем ИИ туда, где раньше требовался человек: обработка заявок, ответы клиентам, квалификация лидов.',
          points: ['Чат-боты для сайта и мессенджеров', 'ИИ-агенты на базе GPT / Claude', 'Обучение на данных вашей компании'],
        },
        {
          title: 'Интеграции и CRM',
          description:
            'Связываем сайт, CRM, платежи, склад и соцсети в единую систему — без ручного переноса данных между сервисами.',
          points: ['Интеграция с CRM и платёжными системами', 'Синхронизация каталогов и заказов', 'Единая база клиентов'],
        },
        {
          title: 'Разработка сайтов на заказ',
          description:
            'Делаем быстрые, современные сайты — самостоятельно или как часть автоматизации, с готовыми интеграциями и формами.',
          points: ['Лендинги и корпоративные сайты', 'Готовая интеграция с CRM и ботами', 'SEO и адаптивная вёрстка'],
        },
      ],
    },
    process: {
      badge: 'Процесс',
      heading: 'От аудита до запуска — за 2–4 недели',
      subheading: 'Прозрачный процесс без сюрпризов: вы видите каждый этап и результат до перехода к следующему.',
      steps: [
        {
          number: '01',
          title: 'Аудит процессов',
          description: 'Разбираем текущие процессы и находим, где команда теряет часы на рутину и ручной перенос данных.',
        },
        {
          number: '02',
          title: 'Проектирование решения',
          description: 'Собираем карту автоматизации: какие сценарии в n8n, какие ИИ-агенты и интеграции нужны бизнесу.',
        },
        {
          number: '03',
          title: 'Внедрение n8n и ИИ',
          description: 'Настраиваем сценарии, подключаем ИИ и интеграции, тестируем на реальных данных перед запуском.',
        },
        {
          number: '04',
          title: 'Поддержка и рост',
          description: 'Мониторим работу сценариев, дорабатываем и масштабируем автоматизацию вместе с ростом компании.',
        },
      ],
    },
    cases: {
      badge: 'Кейсы',
      heading: 'Реальные результаты для малого и среднего бизнеса',
      subheading: 'Несколько проектов, где автоматизация освободила время команды и увеличила выручку.',
      items: [
        {
          tag: 'Недвижимость · Белград',
          title: 'Автоматизация заявок для агентства недвижимости',
          description:
            'Заявки с сайта, Instagram и звонков автоматически попадают в CRM, распределяются по агентам и получают мгновенный ответ от ИИ-бота.',
          metrics: [
            { label: 'Время ответа клиенту', value: '-85%' },
            { label: 'Обработка заявок', value: '24/7' },
          ],
        },
        {
          tag: 'E-commerce',
          title: 'Единая система заказов для интернет-магазина',
          description:
            'Связали сайт, склад и бухгалтерию через n8n: заказы, остатки и накладные синхронизируются без ручного ввода.',
          metrics: [
            { label: 'Ручной труд в день', value: '-6 часов' },
            { label: 'Ошибки в заказах', value: '-90%' },
          ],
        },
        {
          tag: 'Сфера услуг',
          title: 'Сайт + ИИ-бот для записи клиентов',
          description:
            'Новый сайт с онлайн-записью и ИИ-ассистентом в WhatsApp, который отвечает на вопросы и напоминает о визите.',
          metrics: [
            { label: 'Пропущенные заявки', value: '-70%' },
            { label: 'Повторные визиты', value: '+22%' },
          ],
        },
      ],
    },
    testimonials: {
      badge: 'Отзывы',
      heading: 'Что говорят владельцы бизнеса',
      items: [
        {
          quote:
            'За три недели Akround PR настроили сценарии в n8n, которые раньше делали два менеджера вручную. Теперь заявки обрабатываются мгновенно, а команда занимается продажами, а не таблицами.',
          name: 'Марко Петрович',
          role: 'Основатель, агентство недвижимости',
          initials: 'МП',
        },
        {
          quote:
            'Нам сделали не просто сайт, а систему: заявки сами уходят в CRM, а ИИ-бот отвечает клиентам в WhatsApp даже ночью. Окупилось за первый месяц.',
          name: 'Ана Йованович',
          role: 'Директор, сеть студий красоты',
          initials: 'АЙ',
        },
        {
          quote:
            'Ценю, что команда сначала разобралась в наших процессах, а потом предложила решение — без лишних функций и переплат за интеграции, которые нам не нужны.',
          name: 'Никола Стоянович',
          role: 'CEO, интернет-магазин',
          initials: 'НС',
        },
      ],
    },
    faq: {
      badge: 'Вопросы',
      heading: 'Частые вопросы',
      items: [
        {
          question: 'Что если у нас нет чётких процессов, всё держится на людях?',
          answer:
            'Это нормальная точка старта. На аудите мы сами восстанавливаем логику процессов, задаём вопросы команде и оформляем понятную схему — а уже потом переносим её в n8n.',
        },
        {
          question: 'Сколько занимает внедрение автоматизации?',
          answer:
            'Небольшой сценарий — от 5–7 рабочих дней. Комплексная автоматизация отдела с интеграциями и ИИ-агентом обычно занимает 2–4 недели.',
        },
        {
          question: 'Работаете ли вы с бизнесом за пределами Сербии?',
          answer:
            'Да, мы работаем удалённо с малым и средним бизнесом по всей Европе, но фокусируемся на компаниях в Сербии и знаем локальную специфику: CRM, платежи, мессенджеры.',
        },
        {
          question: 'Что будет с автоматизацией после запуска?',
          answer:
            'Мы остаёмся на связи: следим за сценариями, чиним их при изменениях в сервисах и дорабатываем логику по мере роста бизнеса — по подписке или разово.',
        },
        {
          question: 'Можно ли заказать только сайт, без автоматизации?',
          answer:
            'Да, разработка сайтов — отдельная услуга. Но большинство клиентов сразу подключают базовые интеграции: заявки в CRM, уведомления, ИИ-бота на сайте.',
        },
      ],
    },
    finalCta: {
      heading: 'Готовы избавить бизнес от рутины?',
      subheading: '15 минут звонка — и вы узнаете, какие процессы можно автоматизировать уже в этом месяце.',
      cta: 'Забронировать звонок на 15 минут',
      note: 'Без обязательств. Ответим в течение рабочего дня.',
    },
    footer: {
      description:
        'Автоматизация бизнес-процессов на n8n и ИИ, интеграции и сайты на заказ для малого и среднего бизнеса в Сербии.',
      servicesLabel: 'Услуги',
      serviceLinks: ['Автоматизация на n8n', 'ИИ-агенты и чат-боты', 'Интеграции и CRM', 'Разработка сайтов'],
      companyLabel: 'Компания',
      companyLinks: ['Кейсы', 'Процесс работы', 'Отзывы', 'Вопросы'],
      contactsLabel: 'Контакты',
      copyright: 'Все права защищены.',
      location: 'Белград, Сербия',
    },
  },
  sr: {
    meta: {
      title: 'Akround PR — automatizacija biznisa na n8n i AI',
      description:
        'Akround PR — automatizacija poslovnih procesa na n8n-u i AI-u, integracije i izrada sajtova po meri za mala i srednja preduzeća u Srbiji.',
    },
    nav: {
      services: 'Usluge',
      cases: 'Projekti',
      process: 'Proces',
      testimonials: 'Utisci',
      contact: 'Kontakt',
    },
    header: {
      cta: 'Razgovarajmo o projektu',
      openMenu: 'Otvori meni',
      closeMenu: 'Zatvori meni',
    },
    hero: {
      pill: 'Veruju nam vlasnici firmi. Vole nas njihovi timovi.',
      headline1: 'Vaši procesi.',
      headline2: 'Naša automatizacija.',
      subheadline:
        'Pretvaramo smele ideje u automatizaciju na n8n-u i AI-u koja ne samo da izgleda moderno — već štedi sate svake nedelje i ubrzava rast vašeg biznisa.',
      cta: 'Zakažite poziv od 15 minuta',
    },
    techStack: { label: 'Tehnologije sa kojima radimo' },
    services: {
      badge: 'Usluge',
      heading: 'Sve što vam treba da biznis radi bez ručne rutine',
      subheading:
        'Od jednog n8n scenarija do potpune automatizacije odeljenja — biramo rešenje prema obimu i budžetu vaše firme.',
      items: [
        {
          title: 'Automatizacija procesa na n8n-u',
          description:
            'Uklanjamo rutinu iz prodaje, računovodstva i operative: prijave, dokumenti, izveštaji i obaveštenja rade sami od sebe.',
          points: ['Revizija i mapa procesa', 'n8n scenariji "pod ključ"', 'Monitoring i podrška 24/7'],
        },
        {
          title: 'AI agenti i chat-botovi',
          description:
            'Uvodimo AI tamo gde je ranije bio potreban čovek: obrada prijava, odgovori klijentima, kvalifikacija lidova.',
          points: ['Chat-botovi za sajt i mesindžere', 'AI agenti na bazi GPT / Claude', 'Obučavanje na podacima vaše firme'],
        },
        {
          title: 'Integracije i CRM',
          description:
            'Povezujemo sajt, CRM, plaćanja, magacin i društvene mreže u jedinstven sistem — bez ručnog prenosa podataka između servisa.',
          points: ['Integracija sa CRM i platnim sistemima', 'Sinhronizacija kataloga i porudžbina', 'Jedinstvena baza klijenata'],
        },
        {
          title: 'Izrada sajtova po meri',
          description:
            'Pravimo brze, moderne sajtove — samostalno ili kao deo automatizacije, sa gotovim integracijama i formama.',
          points: ['Landing i korporativni sajtovi', 'Gotova integracija sa CRM-om i botovima', 'SEO i responzivan dizajn'],
        },
      ],
    },
    process: {
      badge: 'Proces',
      heading: 'Od revizije do lansiranja — za 2–4 nedelje',
      subheading: 'Transparentan proces bez iznenađenja: vidite svaku fazu i rezultat pre prelaska na sledeću.',
      steps: [
        {
          number: '01',
          title: 'Revizija procesa',
          description: 'Analiziramo trenutne procese i pronalazimo gde tim gubi sate na rutinu i ručni unos podataka.',
        },
        {
          number: '02',
          title: 'Projektovanje rešenja',
          description: 'Pravimo mapu automatizacije: koji n8n scenariji, koji AI agenti i integracije su potrebni vašem biznisu.',
        },
        {
          number: '03',
          title: 'Implementacija n8n i AI',
          description: 'Podešavamo scenarije, povezujemo AI i integracije, testiramo na realnim podacima pre lansiranja.',
        },
        {
          number: '04',
          title: 'Podrška i rast',
          description: 'Pratimo rad scenarija, unapređujemo ih i skaliramo automatizaciju uporedo sa rastom vaše firme.',
        },
      ],
    },
    cases: {
      badge: 'Projekti',
      heading: 'Realni rezultati za mala i srednja preduzeća',
      subheading: 'Nekoliko projekata gde je automatizacija oslobodila vreme tima i povećala prihod.',
      items: [
        {
          tag: 'Nekretnine · Beograd',
          title: 'Automatizacija upita za agenciju za nekretnine',
          description:
            'Upiti sa sajta, Instagrama i poziva automatski stižu u CRM, raspoređuju se po agentima i dobijaju trenutan odgovor od AI-bota.',
          metrics: [
            { label: 'Vreme odgovora klijentu', value: '-85%' },
            { label: 'Obrada upita', value: '24/7' },
          ],
        },
        {
          tag: 'E-commerce',
          title: 'Jedinstven sistem porudžbina za online prodavnicu',
          description:
            'Povezali smo sajt, magacin i računovodstvo preko n8n-a: porudžbine, zalihe i otpremnice se sinhronizuju bez ručnog unosa.',
          metrics: [
            { label: 'Ručni rad dnevno', value: '-6 sati' },
            { label: 'Greške u porudžbinama', value: '-90%' },
          ],
        },
        {
          tag: 'Uslužna delatnost',
          title: 'Sajt + AI-bot za zakazivanje termina',
          description:
            'Novi sajt sa online zakazivanjem i AI-asistentom na WhatsApp-u koji odgovara na pitanja i podseća na termin.',
          metrics: [
            { label: 'Propušteni upiti', value: '-70%' },
            { label: 'Ponovne posete', value: '+22%' },
          ],
        },
      ],
    },
    testimonials: {
      badge: 'Utisci',
      heading: 'Šta kažu vlasnici biznisa',
      items: [
        {
          quote:
            'Za tri nedelje Akround PR je podesio n8n scenarije koje su ranije ručno radila dva menadžera. Sada se upiti obrađuju trenutno, a tim se bavi prodajom, a ne tabelama.',
          name: 'Marko Petrović',
          role: 'Osnivač, agencija za nekretnine',
          initials: 'MP',
        },
        {
          quote:
            'Napravili su nam ne samo sajt, već sistem: upiti sami idu u CRM, a AI-bot odgovara klijentima na WhatsApp-u čak i noću. Isplatilo se već prvog meseca.',
          name: 'Ana Jovanović',
          role: 'Direktorka, lanac studija lepote',
          initials: 'AJ',
        },
        {
          quote:
            'Cenim to što je tim prvo razumeo naše procese, a tek onda predložio rešenje — bez suvišnih funkcija i plaćanja integracija koje nam ne trebaju.',
          name: 'Nikola Stojanović',
          role: 'CEO, online prodavnica',
          initials: 'NS',
        },
      ],
    },
    faq: {
      badge: 'Pitanja',
      heading: 'Česta pitanja',
      items: [
        {
          question: 'Šta ako nemamo jasne procese i sve zavisi od ljudi?',
          answer:
            'To je sasvim normalna polazna tačka. Tokom revizije sami rekonstruišemo logiku procesa, postavljamo pitanja timu i pravimo jasnu šemu — a tek onda je prenosimo u n8n.',
        },
        {
          question: 'Koliko traje implementacija automatizacije?',
          answer:
            'Manji scenario traje od 5 do 7 radnih dana. Kompleksna automatizacija odeljenja sa integracijama i AI-agentom obično traje 2–4 nedelje.',
        },
        {
          question: 'Da li radite sa biznisima van Srbije?',
          answer:
            'Da, radimo na daljinu sa malim i srednjim biznisima širom Evrope, ali smo fokusirani na firme u Srbiji i poznajemo lokalne specifičnosti: CRM, plaćanja, mesindžere.',
        },
        {
          question: 'Šta se dešava sa automatizacijom nakon lansiranja?',
          answer:
            'Ostajemo dostupni: pratimo scenarije, popravljamo ih kada se servisi promene i unapređujemo logiku kako vaš biznis raste — po pretplati ili jednokratno.',
        },
        {
          question: 'Da li mogu naručiti samo sajt, bez automatizacije?',
          answer:
            'Da, izrada sajtova je posebna usluga. Ali većina klijenata odmah dodaje osnovne integracije: upiti u CRM, obaveštenja, AI-bot na sajtu.',
        },
      ],
    },
    finalCta: {
      heading: 'Spremni da oslobodite biznis rutine?',
      subheading: '15 minuta razgovora — i saznaćete koje procese možete automatizovati već ovog meseca.',
      cta: 'Zakažite poziv od 15 minuta',
      note: 'Bez obaveza. Odgovaramo u toku radnog dana.',
    },
    footer: {
      description:
        'Automatizacija poslovnih procesa na n8n-u i AI-u, integracije i izrada sajtova po meri za mala i srednja preduzeća u Srbiji.',
      servicesLabel: 'Usluge',
      serviceLinks: ['Automatizacija na n8n-u', 'AI agenti i chat-botovi', 'Integracije i CRM', 'Izrada sajtova'],
      companyLabel: 'Kompanija',
      companyLinks: ['Projekti', 'Proces rada', 'Utisci', 'Pitanja'],
      contactsLabel: 'Kontakt',
      copyright: 'Sva prava zadržana.',
      location: 'Beograd, Srbija',
    },
  },
}
