/* ============================================================================
   AKROUND PR — ALL SITE TEXT (Serbian + Russian)
   ----------------------------------------------------------------------------
   Every word on the page lives in this file. To change the copy, edit the text
   between the quotes and re-upload. Nothing else needs to change.

   RULES
   • sr = Serbian (Latin script), ru = Russian.
   • The two objects must always have exactly the same keys. If you add a line
     to sr, add the same line to ru — otherwise that spot stays empty.
   • To add or remove a card / step / bullet, add or remove an item in the
     matching list. The layout adapts automatically.
   • {brand} is replaced by the company name from config.js.
   • In headline fields, | marks a line break.
   ============================================================================ */

window.AKROUND_CONTENT = {

/* ==========================================================================
   SERBIAN
   ========================================================================== */
sr: {
  meta: {
    title: 'Akround PR — automatizacija poslovnih procesa za mala preduzeća u Srbiji',
    description: 'Automatizujemo rutinu malog biznisa u Srbiji: prijem porudžbina, bazu klijenata, dokumente, podsetnike i izveštaje. Pravimo i landing stranice. Besplatna konsultacija.',
    ogImageAlt: 'Akround PR — automatizacija poslovnih procesa',
  },

  lang: { label: 'Jezik', sr: 'SR', ru: 'RU', srFull: 'Srpski', ruFull: 'Ruski' },

  nav: {
    skip: 'Pređite na sadržaj',
    menuLabel: 'Glavni meni',
    problem: 'Problem',
    services: 'Automatizacija',
    process: 'Kako radimo',
    cases: 'Primeri',
    contact: 'Kontakt',
    cta: 'Konsultacija',
  },

  /* --- 1. HERO ---------------------------------------------------------- */
  hero: {
    eyebrow: 'Automatizacija poslovnih procesa · Srbija',
    // | = line break in the big headline
    title: 'Neka rutina|radi sama.',
    subtitle: 'Pomažemo malim firmama u Srbiji da prestanu da prekucavaju podatke rukom. Porudžbine, klijenti, dokumenti i izveštaji rade se sami — vi se bavite poslom.',
    ctaPrimary: 'Besplatna konsultacija',
    ctaSecondary: 'Kako radimo',
    note: 'Javljamo se u roku od 24 sata. Konsultacija ne obavezuje ni na šta.',
    diagramLabel: 'Šema: razbacani zadaci se povezuju u jedan tok',
    // Short labels on purpose — these are chips in a diagram, not sentences.
    diagramNodes: ['Upit', 'Baza', 'Dokument', 'Podsetnik', 'Izveštaj', 'Vi'],
  },

  /* --- 2. PAIN POINT ---------------------------------------------------- */
  pain: {
    index: '01',
    kicker: 'Problem',
    title: 'Poznato?',
    items: [
      { label: 'Pet verzija tabele', text: 'Podaci žive u tabelama, porukama i nečijoj glavi. Niko ne zna koja verzija je tačna.' },
      { label: 'Prekucavanje svaki dan', text: 'Iste porudžbine prepisujete iz poruka u tabelu, pa iz tabele u fakturu.' },
      { label: 'Upit bez odgovora', text: 'Ponuda je poslata, niko nije pozvao nazad. Posao ode konkurenciji koja se javila prva.' },
      { label: 'Sve staje bez vas', text: 'Vi ste usko grlo. Odmor ili bolovanje znači da firma radi na pola.' },
    ],
    closing: 'Ovo nisu problemi korporacija. Ovo je svakodnevica malog biznisa.',
  },

  /* --- 3. AUTOMATION (primary service) ---------------------------------- */
  services: {
    index: '02',
    kicker: 'Glavna usluga',
    title: 'Automatizacija procesa',
    intro: 'Ne prodajemo „digitalnu transformaciju“. Uzmemo jedan proces koji vam jede vreme i napravimo da radi bez vas. Pa onda sledeći.',
    items: [
      { num: '01', title: 'Prijem i obrada porudžbina', text: 'Upiti sa sajta, Instagrama, Vibera i WhatsApp-a stižu na jedno mesto, sami se upisuju u bazu i dobijaju odgovornu osobu i rok.' },
      { num: '02', title: 'Baza klijenata i CRM', text: 'Jedno mesto umesto pet: istorija saradnje, status posla i podsetnik kada je vreme za sledeći kontakt.' },
      { num: '03', title: 'Dokumenti i fakture', text: 'Predračun, faktura i ugovor popunjavaju se sami iz podataka o klijentu i odlaze na mejl bez vašeg kucanja.' },
      { num: '04', title: 'Podsetnici i obaveštenja', text: 'Klijent dobije potvrdu, vi dobijete upozorenje kada nešto kasni. Ništa ne ostaje da visi u vazduhu.' },
      { num: '05', title: 'Izveštaji bez ručnog rada', text: 'Promet, novi klijenti, neplaćeni računi — gotov izveštaj u Telegramu svakog ponedeljka ujutru.' },
    ],
    footnote: 'Povezujemo alate koje već koristite — Google tabele, Telegram, WhatsApp, Viber, Notion — bez selidbe na skupe platforme.',
  },

  /* --- 4. LANDING PAGES (complementary service) ------------------------- */
  landing: {
    index: '03',
    kicker: 'Dodatna usluga',
    title: 'I sajt koji puni taj sistem',
    intro: 'Automatizacija ima smisla kada ima šta da obrađuje. Zato pravimo i landing stranice — ne kao zaseban proizvod, nego kao ulaz u vaš sistem.',
    body: 'Stranica prikuplja upite, a oni odmah ulaze u proces koji smo već postavili: upisuju se u bazu, dobijaju odgovornu osobu i podsetnik. Bez prekucavanja iz mejla u tabelu.',
    items: [
      { title: 'Brzo i na telefonu', text: 'Učitava se za sekundu, čita se lako na malom ekranu — tamo je većina vaših posetilaca.' },
      { title: 'Forma vezana za vaš sistem', text: 'Upit ide pravo u bazu i u Telegram, a ne u zaboravljeno sanduče.' },
      { title: 'Srpski i ruski', text: 'Dve verzije teksta ako radite i sa domaćim i sa ruskojezičnim klijentima.' },
      { title: 'Bez mesečne pretplate', text: 'Nema zakupa konstruktora. Fajlovi i domen su vaši, hosting košta koliko i kafa mesečno.' },
    ],
  },

  /* --- 5. HOW WE WORK --------------------------------------------------- */
  process: {
    index: '04',
    kicker: 'Kako radimo',
    title: 'Četiri koraka',
    intro: 'Bez šestomesečnih projekata i prezentacija na četrdeset strana.',
    steps: [
      { num: '01', title: 'Razgovor, 30 minuta', text: 'Pitamo šta vam oduzima najviše vremena i gde najčešće nastaju greške. Besplatno.' },
      { num: '02', title: 'Mapa procesa', text: 'Zapišemo kako proces teče danas, gde curi vreme i šta se isplati automatizovati prvo. Mapa ostaje vama i ako ne nastavimo saradnju.' },
      { num: '03', title: 'Sklapanje sistema', text: 'Povezujemo alate i testiramo na vašim stvarnim podacima. Za većinu procesa treba jedna do tri nedelje.' },
      { num: '04', title: 'Predaja i podrška', text: 'Pokažemo timu kako se koristi i ostavimo kratko uputstvo. Prvih mesec dana pratimo rad i doterujemo.' },
    ],
  },

  /* --- 6. CASE STUDIES -------------------------------------------------- */
  cases: {
    index: '05',
    kicker: 'Primeri',
    title: 'Kako to izgleda u praksi',
    examplesLabel: 'Primeri tipičnih projekata',
    beforeLabel: 'Bilo',
    afterLabel: 'Postalo',
    items: [
      {
        tag: 'Knjigovodstvena agencija',
        title: 'Dokumenta sa četiri kanala',
        before: 'Klijenti šalju papire na mejl, Viber, WhatsApp i donose ih lično. Asistent svaki dan izdvaja oko tri sata da ih preimenuje, razvrsta po firmama i podseti ko šta nije poslao.',
        after: 'Klijent šalje dokument jednom Telegram botu. Sistem ga sam imenuje, smešta u folder te firme i na kraju dana šalje spisak onih koji kasne. Ostaje oko četrdeset minuta dnevno na proveru.',
      },
      {
        tag: 'Vođenje društvenih mreža',
        title: 'Upiti koji se gube u porukama',
        before: 'Poruke stižu na Instagram, Facebook i WhatsApp. Odgovor kasni do sutradan, a deo upita jednostavno ostane nepročitan u drugom sandučetu.',
        after: 'Svi upiti se slivaju u jednu tablu sa statusom i rokom. Prvi odgovor stiže u par minuta, a nijedan upit ne može da se zatvori dok neko ne označi ishod.',
      },
      {
        tag: 'Seosko gazdinstvo sa dostavom',
        title: 'Porudžbine u svesci',
        before: 'Narudžbine za dostavu zapisuju se u svesku i po porukama. Greške u adresama, zaboravljene isporuke i pozivi „gde mi je paket“ svakog četvrtka.',
        after: 'Porudžbina sa forme i iz poruka pravi listu isporuka po danima i sortira redosled adresa. Kupac dobije poruku kada mu je dostava krenula. Sveska više ne postoji.',
      },
    ],
  },

  /* --- 7. WHY US -------------------------------------------------------- */
  why: {
    index: '06',
    kicker: 'Zašto mi',
    title: 'Šta nas razlikuje',
    items: [
      { num: '01', title: 'Radimo sa malim biznisom', text: 'Ne prodajemo korporativna rešenja skrojena za sto zaposlenih. Rešavamo probleme firmi od dva do dvadeset ljudi.' },
      { num: '02', title: 'Koristimo alate koje već imate', text: 'Ne teramo vas na skupe platforme. Ako posao rešava Google tabela, rešiće ga Google tabela.' },
      { num: '03', title: 'Govorimo ljudskim jezikom', text: 'Bez „sinergije“ i „ekosistema“. Kažemo šta radimo, koliko traje i koliko košta — pre nego što počnemo.' },
      { num: '04', title: 'Sistem ostaje vaš', text: 'Nalozi, pristupi i uputstva glase na vaše ime. Ako sutra prestanemo da radimo zajedno, sve nastavlja da radi.' },
      { num: '05', title: 'Srpski i ruski', text: 'Radimo na oba jezika — i sa domaćim firmama i sa preduzetnicima koji su posao preselili u Srbiju.' },
      { num: '06', title: 'Počinjemo od malog', text: 'Prvi rezultat vidite za nedelju-dve, a ne posle pola godine. Dalje idemo samo ako se isplati.' },
    ],
  },

  /* --- 8. CTA ----------------------------------------------------------- */
  cta: {
    title: 'Pola sata razgovora — i znate šta se kod vas može automatizovati.',
    text: 'Konsultacija je besplatna i ne obavezuje. Čak i ako ne budemo radili zajedno, ostaje vam mapa procesa sa mestima gde se gubi vreme.',
    button: 'Zakažite konsultaciju',
  },

  /* --- 9. CONTACT ------------------------------------------------------- */
  contact: {
    index: '07',
    kicker: 'Kontakt',
    title: 'Javite se',
    text: 'Pišite na Telegram ili WhatsApp — odgovaramo tokom radnog dana. Ako vam je lakše, ostavite kontakt i mi zovemo vas.',
    telegram: 'Pišite na Telegram',
    whatsapp: 'Pišite na WhatsApp',
    phoneLabel: 'Telefon',
    emailLabel: 'Mejl',
    hours: 'Ponedeljak–petak, 09–18 h (CET)',
    formTitle: 'Ostavite zahtev',
    formNote: 'Popunjavanje traje minut. Ne šaljemo newsletter i ne prosleđujemo kontakte trećim licima.',
    fields: {
      name: { label: 'Kako se zovete', placeholder: 'Marko' },
      contact: { label: 'Telefon ili Telegram', placeholder: '+381 60 123 4567 ili @korisnik' },
      message: { label: 'Šta treba da se reši', placeholder: 'Ukratko: koji proces vam oduzima najviše vremena' },
    },
    submit: 'Pošaljite zahtev',
    submitting: 'Šaljemo…',
    successTitle: 'Zahtev je primljen.',
    successText: 'Hvala. Javljamo se na dati kontakt u roku od 24 sata, radnim danima obično brže.',
    successAgain: 'Pošaljite još jedan zahtev',
    errorTitle: 'Slanje nije uspelo.',
    errorText: 'Izvinjavamo se — nešto je puklo na putu. Pošaljite poruku direktno, stiže nam odmah:',
    errorRetry: 'Pokušajte ponovo',
    errors: {
      name: 'Unesite ime, bar dva slova.',
      contact: 'Unesite telefon ili Telegram korisničko ime.',
      message: 'Napišite ukratko šta treba da se reši, bar deset slova.',
      tooFast: 'Sačekajte trenutak pa pošaljite ponovo.',
      summary: 'Proverite označena polja.',
    },
  },

  /* --- 10. FOOTER ------------------------------------------------------- */
  footer: {
    tagline: 'Automatizacija poslovnih procesa i landing stranice za mala preduzeća u Srbiji.',
    rights: 'Sva prava zadržana.',
    backToTop: 'Na vrh',
  },

  noscript: 'Za rad sajta potreban je JavaScript. Pišite nam direktno na Telegram ili WhatsApp — javljamo se u roku od 24 sata.',
},

/* ==========================================================================
   RUSSIAN
   ========================================================================== */
ru: {
  meta: {
    title: 'Akround PR — автоматизация бизнес-процессов для малого бизнеса в Сербии',
    description: 'Автоматизируем рутину малого бизнеса в Сербии: приём заявок, база клиентов, документы, напоминания и отчёты. Делаем и лендинги. Бесплатная консультация.',
    ogImageAlt: 'Akround PR — автоматизация бизнес-процессов',
  },

  lang: { label: 'Язык', sr: 'SR', ru: 'RU', srFull: 'Сербский', ruFull: 'Русский' },

  nav: {
    skip: 'Перейти к содержанию',
    menuLabel: 'Главное меню',
    problem: 'Проблема',
    services: 'Автоматизация',
    process: 'Как работаем',
    cases: 'Примеры',
    contact: 'Контакты',
    cta: 'Консультация',
  },

  /* --- 1. HERO ---------------------------------------------------------- */
  hero: {
    eyebrow: 'Автоматизация бизнес-процессов · Сербия',
    title: 'Пусть рутина|работает сама.',
    subtitle: 'Помогаем малому бизнесу в Сербии перестать переносить данные руками. Заявки, клиенты, документы и отчёты делаются сами — вы занимаетесь делом.',
    ctaPrimary: 'Бесплатная консультация',
    ctaSecondary: 'Как мы работаем',
    note: 'Отвечаем в течение 24 часов. Консультация ни к чему не обязывает.',
    diagramLabel: 'Схема: разрозненные задачи связываются в один поток',
    // Short labels on purpose — these are chips in a diagram, not sentences.
    diagramNodes: ['Заявка', 'База', 'Документ', 'Контроль', 'Отчёт', 'Вы'],
  },

  /* --- 2. PAIN POINT ---------------------------------------------------- */
  pain: {
    index: '01',
    kicker: 'Проблема',
    title: 'Знакомо?',
    items: [
      { label: 'Пять версий таблицы', text: 'Данные живут в таблицах, переписке и в чьей-то голове. Никто не знает, какая версия верная.' },
      { label: 'Каждый день вручную', text: 'Одни и те же заявки вы переносите из сообщений в таблицу, а из таблицы в счёт.' },
      { label: 'Заявка без ответа', text: 'Предложение отправлено, никто не перезвонил. Клиент уходит к тем, кто ответил первым.' },
      { label: 'Без вас всё встаёт', text: 'Вы — узкое место. Отпуск или больничный означает, что бизнес работает вполсилы.' },
    ],
    closing: 'Это не проблемы корпораций. Это будни малого бизнеса.',
  },

  /* --- 3. AUTOMATION (primary service) ---------------------------------- */
  services: {
    index: '02',
    kicker: 'Основная услуга',
    title: 'Автоматизация процессов',
    intro: 'Мы не продаём «цифровую трансформацию». Берём один процесс, который съедает ваше время, и делаем так, чтобы он шёл без вас. Потом следующий.',
    items: [
      { num: '01', title: 'Приём и обработка заявок', text: 'Заявки с сайта, Instagram, Viber и WhatsApp попадают в одно место, сами записываются в базу и получают ответственного и срок.' },
      { num: '02', title: 'База клиентов и CRM', text: 'Одно место вместо пяти: история работы, статус сделки и напоминание, когда пора связаться снова.' },
      { num: '03', title: 'Документы и счета', text: 'Счёт, акт и договор заполняются сами из данных клиента и уходят на почту без вашего участия.' },
      { num: '04', title: 'Напоминания и уведомления', text: 'Клиент получает подтверждение, вы — сигнал, когда что-то просрочено. Ничего не повисает в воздухе.' },
      { num: '05', title: 'Отчёты без ручной работы', text: 'Выручка, новые клиенты, неоплаченные счета — готовый отчёт в Telegram каждый понедельник утром.' },
    ],
    footnote: 'Связываем инструменты, которыми вы уже пользуетесь — Google Таблицы, Telegram, WhatsApp, Viber, Notion — без переезда на дорогие платформы.',
  },

  /* --- 4. LANDING PAGES (complementary service) ------------------------- */
  landing: {
    index: '03',
    kicker: 'Дополнительная услуга',
    title: 'И сайт, который наполняет эту систему',
    intro: 'Автоматизация имеет смысл, когда ей есть что обрабатывать. Поэтому мы делаем и лендинги — не как отдельный продукт, а как вход в вашу систему.',
    body: 'Страница собирает заявки, и они сразу попадают в уже настроенный процесс: записываются в базу, получают ответственного и напоминание. Без переноса из почты в таблицу.',
    items: [
      { title: 'Быстро и с телефона', text: 'Загружается за секунду и читается на маленьком экране — именно там большинство ваших посетителей.' },
      { title: 'Форма связана с системой', text: 'Заявка идёт прямо в базу и в Telegram, а не в забытый почтовый ящик.' },
      { title: 'Сербский и русский', text: 'Две версии текста, если вы работаете и с местными, и с русскоязычными клиентами.' },
      { title: 'Без ежемесячной подписки', text: 'Никакой аренды конструктора. Файлы и домен ваши, хостинг стоит как чашка кофе в месяц.' },
    ],
  },

  /* --- 5. HOW WE WORK --------------------------------------------------- */
  process: {
    index: '04',
    kicker: 'Как работаем',
    title: 'Четыре шага',
    intro: 'Без полугодовых проектов и презентаций на сорок страниц.',
    steps: [
      { num: '01', title: 'Разговор, 30 минут', text: 'Спрашиваем, что забирает больше всего времени и где чаще всего появляются ошибки. Бесплатно.' },
      { num: '02', title: 'Карта процесса', text: 'Записываем, как процесс идёт сейчас, где утекает время и что выгоднее автоматизировать первым. Карта остаётся у вас, даже если мы не продолжим.' },
      { num: '03', title: 'Сборка системы', text: 'Связываем инструменты и проверяем на ваших реальных данных. Большинству процессов нужно от одной до трёх недель.' },
      { num: '04', title: 'Передача и поддержка', text: 'Показываем команде, как всё работает, и оставляем короткую инструкцию. Первый месяц следим и дорабатываем.' },
    ],
  },

  /* --- 6. CASE STUDIES -------------------------------------------------- */
  cases: {
    index: '05',
    kicker: 'Примеры',
    title: 'Как это выглядит на практике',
    examplesLabel: 'Примеры типовых проектов',
    beforeLabel: 'Было',
    afterLabel: 'Стало',
    items: [
      {
        tag: 'Бухгалтерское агентство',
        title: 'Документы из четырёх каналов',
        before: 'Клиенты присылают бумаги на почту, в Viber, в WhatsApp и приносят лично. Ассистент каждый день тратит около трёх часов, чтобы переименовать их, разложить по фирмам и напомнить, кто что не прислал.',
        after: 'Клиент отправляет документ одному Telegram-боту. Система сама называет файл, кладёт его в папку нужной фирмы и вечером присылает список тех, кто опаздывает. На проверку остаётся около сорока минут в день.',
      },
      {
        tag: 'Ведение соцсетей',
        title: 'Заявки, которые теряются в переписке',
        before: 'Сообщения приходят в Instagram, Facebook и WhatsApp. Ответ задерживается до следующего дня, а часть заявок так и остаётся непрочитанной в другой папке.',
        after: 'Все обращения стекаются в одну доску со статусом и сроком. Первый ответ уходит за пару минут, и ни одну заявку нельзя закрыть, пока кто-то не отметит результат.',
      },
      {
        tag: 'Фермерское хозяйство с доставкой',
        title: 'Заказы в тетрадке',
        before: 'Заказы на доставку записываются в тетрадь и по сообщениям. Ошибки в адресах, забытые доставки и звонки «где мой заказ» каждый четверг.',
        after: 'Заказы с формы и из сообщений собираются в список доставок по дням и сортируют порядок адресов. Покупатель получает сообщение, когда доставка выехала. Тетради больше нет.',
      },
    ],
  },

  /* --- 7. WHY US -------------------------------------------------------- */
  why: {
    index: '06',
    kicker: 'Почему мы',
    title: 'Чем мы отличаемся',
    items: [
      { num: '01', title: 'Работаем с малым бизнесом', text: 'Мы не продаём корпоративные решения, рассчитанные на сто сотрудников. Решаем задачи компаний от двух до двадцати человек.' },
      { num: '02', title: 'Используем то, что у вас уже есть', text: 'Не тянем вас на дорогие платформы. Если задачу решает Google Таблица — её решит Google Таблица.' },
      { num: '03', title: 'Говорим человеческим языком', text: 'Без «синергии» и «экосистем». Говорим, что делаем, сколько это займёт и сколько стоит — до начала работы.' },
      { num: '04', title: 'Система остаётся вашей', text: 'Аккаунты, доступы и инструкции оформлены на вас. Если завтра мы перестанем работать вместе, всё продолжит работать.' },
      { num: '05', title: 'Сербский и русский', text: 'Работаем на обоих языках — и с местными компаниями, и с предпринимателями, переехавшими в Сербию.' },
      { num: '06', title: 'Начинаем с малого', text: 'Первый результат вы видите через неделю-две, а не через полгода. Дальше идём, только если это окупается.' },
    ],
  },

  /* --- 8. CTA ----------------------------------------------------------- */
  cta: {
    title: 'Полчаса разговора — и вы знаете, что у вас можно автоматизировать.',
    text: 'Консультация бесплатная и ни к чему не обязывает. Даже если мы не начнём работать вместе, у вас останется карта процесса с местами, где теряется время.',
    button: 'Записаться на консультацию',
  },

  /* --- 9. CONTACT ------------------------------------------------------- */
  contact: {
    index: '07',
    kicker: 'Контакты',
    title: 'Напишите нам',
    text: 'Пишите в Telegram или WhatsApp — отвечаем в течение рабочего дня. Если удобнее, оставьте контакт, и мы позвоним сами.',
    telegram: 'Написать в Telegram',
    whatsapp: 'Написать в WhatsApp',
    phoneLabel: 'Телефон',
    emailLabel: 'Почта',
    hours: 'Понедельник–пятница, 09–18 (CET)',
    formTitle: 'Оставьте заявку',
    formNote: 'Заполнение занимает минуту. Рассылок не шлём, контакты третьим лицам не передаём.',
    fields: {
      name: { label: 'Как вас зовут', placeholder: 'Марк' },
      contact: { label: 'Телефон или Telegram', placeholder: '+381 60 123 4567 или @username' },
      message: { label: 'Что нужно решить', placeholder: 'Коротко: какой процесс забирает больше всего времени' },
    },
    submit: 'Отправить заявку',
    submitting: 'Отправляем…',
    successTitle: 'Заявка принята.',
    successText: 'Спасибо. Свяжемся по указанному контакту в течение 24 часов, в рабочие дни обычно быстрее.',
    successAgain: 'Отправить ещё одну заявку',
    errorTitle: 'Отправить не удалось.',
    errorText: 'Извините — что-то сломалось по дороге. Напишите напрямую, это дойдёт сразу:',
    errorRetry: 'Попробовать снова',
    errors: {
      name: 'Введите имя, хотя бы две буквы.',
      contact: 'Введите телефон или имя пользователя в Telegram.',
      message: 'Коротко опишите задачу, хотя бы десять символов.',
      tooFast: 'Подождите секунду и отправьте ещё раз.',
      summary: 'Проверьте отмеченные поля.',
    },
  },

  /* --- 10. FOOTER ------------------------------------------------------- */
  footer: {
    tagline: 'Автоматизация бизнес-процессов и лендинги для малого бизнеса в Сербии.',
    rights: 'Все права защищены.',
    backToTop: 'Наверх',
  },

  noscript: 'Для работы сайта нужен JavaScript. Напишите нам напрямую в Telegram или WhatsApp — отвечаем в течение 24 часов.',
},

};
