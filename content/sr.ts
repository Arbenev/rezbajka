import type { Dictionary } from "./types";

// Serbian (Latin). Machine-assisted translation from content/ru.ts —
// flagged in PLAN.md for a native-speaker pass before launch.
export const sr: Dictionary = {
  meta: {
    title: "Rezbajka — autorske datoteke za lasersko sečenje metala i 3D štampu",
    description:
      "Rezbajka crta priču i pretvara je u datoteku: autorski DXF/STEP za lasersko sečenje metala i STL/3MF za 3D štampu. Balkanski ornament, zatvoreni konturi, spremno za mašinu.",
  },

  skipToContent: "Pređi na sadržaj",
  localeSwitchLabel: "Jezik",

  header: {
    logoLabel: "Rezbajka",
    nav: [
      { href: "#story", label: "O brendu" },
      { href: "#metal", label: "Metal" },
      { href: "#printing", label: "3D štampa" },
      { href: "#process", label: "Proces" },
      { href: "#why", label: "Zašto mi" },
    ],
    cta: "Razgovarajmo o projektu",
  },

  hero: {
    eyebrow: "Autorske datoteke za laser i 3D štampu",
    headlineBefore: "Mi crtamo priču — mašina je",
    headlineAccent: "iseca",
    headlineAfter: "",
    subhead:
      "Rezbajka: sopstvena priča, balkanski ornament, zatvoreni konturi. Datoteka je spremna za mašinu od prvog reza — za metal i za 3D štampu.",
    primaryCta: "Razgovarajmo o projektu",
    secondaryCta: "Pogledajte ogradu-priču",
    tags: ["Lasersko sečenje metala", "3D štampa", "RU / SR"],
    caption: "Kapija iz ograde-priče „Baštenska veštica i mačak strelac“ — stvaran rad Rezbajke",
  },

  story: {
    eyebrow: "O brendu",
    title: "Baštenska veštica i mačak strelac",
    intro:
      "Deset panela ograde koji se čitaju s leva na desno kao kratak strip o kući i njenim stanovnicima — sa humorom, blagom satirom i provodnim sižeom o mačku strelcu koji večito kasni da uhvati suparničkog lopova. Ne crtamo ornament radi ornamenta: prvo postoji priča, tek onda uzorak u kome je isečena.",
    panels: [
      {
        id: "panel-02",
        alt: "Kuća veštice: mačka na metli spremna za let, sova motri sa dimnjaka, ruže cvetaju u saksiji",
        caption: "Kuća se budi: mačka će svakog trena poleteti sa krova na metli. Sova sa dimnjaka pravi se da ništa ne vidi.",
      },
      {
        id: "panel-03",
        alt: "Jež nosi ukradeni paradajz, puž ga gleda s prekorom, unaokolo suncokreti",
        caption: "Jež-lopov opet nosi paradajz. Puž ga gleda s očiglednim prekorom — ali ni rogom ne mrda da ga zaustavi.",
      },
      {
        id: "panel-04",
        alt: "Mačka nišani lukom prema gredici, pored miš među čokotima paradajza",
        caption: "Mačak strelac nišani u gredicu. Lopov je i ovog puta pobegao pola koraka pre hica.",
      },
      {
        id: "panel-05",
        alt: "Petao diže uzbunu, kokoške i pilići beže duž ograde",
        caption: "Petao oglašava opštu uzbunu. Pilići beže kao da im ovo nije prvi put.",
      },
      {
        id: "panel-06",
        alt: "Kapija: dve mačke nos uz nos, iznad ukrštene metla i luk, mesec i zvezde, dole bordura od paradajza",
        caption: "Kapija ograde: metla i luk ukršteni kao porodični grb — dvoje što čuvaju kuću, nos uz nos.",
      },
      {
        id: "panel-08",
        alt: "Patke marširaju u vertikalnoj koloni duž ograde",
        caption: "Patke marširaju u stroju — jedine u ovoj kući koje nikad ne kasne.",
      },
      {
        id: "panel-09",
        alt: "Paun širi rep, paunica demonstrativno okrenula glavu",
        caption: "Paun širi rep preko celog panela. Paunica gleda na drugu stranu — ne prvi put.",
      },
      {
        id: "panel-10",
        alt: "Levo krilo velike kapije: mačak uči mlađeg da nišani lukom, u pozadini sunce izlazi",
        caption: "Levo krilo velike kapije — čas streljaštva. Porodično umeće se prenosi dok još ima vremena.",
      },
      {
        id: "panel-11",
        alt: "Desno krilo velike kapije: veštica-mačka u šeširu meša kotao na vatri",
        caption: "Desno krilo — na vatri ključa nešto sumnjivo slično boršču. Sa onim istim paradajzom, naravno.",
      },
    ],
    stripHint: "Listajte traku strelicama ili prevlačenjem — paneli se čitaju s leva na desno, kao stranice",
    factsTitle: "Šta stoji iza slike",
    facts: [
      { value: "195 cm", label: "otvor — paneli su širi za 190 cm, po 2,5 cm sa svake strane za pričvršćivanje za stubove" },
      { value: "3 cm", label: "odmak crteža od ivice lima — tehnološka zona laserskog sečenja" },
      { value: "1 šablon", label: "svi konturi su zatvoreni i povezani u jedinstven samonosivi deo" },
    ],
  },

  metal: {
    eyebrow: "Pravac 1",
    labelTitle: "Metal",
    labelText:
      "Datoteke za lasersko sečenje: DXF i DWG sa zatvorenim konturima, kompenzacijom reza i rasporedom na limu. Radimo prema vašem materijalu, debljini i mašini.",
    cards: [
      {
        title: "Ograde",
        description:
          "Paneli-priče po uzoru na „Baštensku vešticu“: sopstveni siže umesto kataloškog uzorka, uz proračun za montažu na stubove i ponovljivost šare.",
        href: "?tema=zabor#cta",
        linkLabel: "Razgovarajmo o ogradi",
      },
      {
        title: "Kapije",
        description:
          "Rasklopiva ili zavarena konstrukcija, figuralno sečenje krila, autorski motiv preko celog raspona — od skice do datoteke spremne za mašinu.",
        href: "?tema=vorota#cta",
        linkLabel: "Razgovarajmo o kapiji",
      },
      {
        title: "Ekrani i pregrade",
        description:
          "Dekorativni ekrani za fasadu, nadstrešnicu ili enterijer: ažurno sečenje, precizan proračun minimalnih mostova za konkretan metal.",
        href: "?tema=ekran#cta",
        linkLabel: "Razgovarajmo o ekranu",
      },
    ],
  },

  printing: {
    eyebrow: "Pravac 2",
    labelTitle: "3D štampa",
    labelText:
      "Modeli za FDM, SLA i SLS: parametrijska geometrija, proračun zidova i naleganja, priprema sklopova. Od ideje i fotografije do datoteke spremne za štampu.",
    categories: [
      {
        title: "Poklon ambalaža",
        description: "Imenovane kutije i futrole za konkretan poklon — sa žlebovima, kopčama i vašim motivom na poklopcu.",
        examples: ["Kutija za flašu", "Futrola za nakit", "Poklon set"],
        href: "?tema=upakovka#cta",
        linkLabel: "Razgovarajmo o ambalaži",
      },
      {
        title: "Enterijer",
        description: "Lampe, vaze, postolja i paneli — objekti projektovani za konkretno mesto u domu.",
        examples: ["Lampa", "Vaza", "Zidni panel"],
        href: "?tema=interer#cta",
        linkLabel: "Razgovarajmo o objektu",
      },
      {
        title: "Figurice",
        description: "Likovi po fotografiji, skici ili čistoj ideji — ovde ide sva ironija sakupljena u priči o ogradi.",
        examples: ["Portret ljubimca", "Lik po narudžbini", "Mini serija"],
        href: "?tema=figurki#cta",
        linkLabel: "Razgovarajmo o figurici",
      },
    ],
  },

  process: {
    eyebrow: "Kako to izgleda",
    title: "Četiri koraka od ideje do datoteke",
    lede: "Ista ruta za metal i za štampu — menja se samo ono što se dešava unutar svakog koraka.",
    steps: [
      {
        number: "01",
        title: "Skica ili ideja",
        description: "Pošaljite fotografiju, referencu ili samo opis — dovoljno je da počnemo razgovor.",
        duration: "istog dana",
      },
      {
        number: "02",
        title: "Ponuda i rok",
        description: "Procenimo složenost sižea i geometrije, kažemo cenu i rok pre nego što bilo šta platite.",
        duration: "do 2 dana",
      },
      {
        number: "03",
        title: "Izrada i provera",
        description: "Gradimo model i proveravamo ga za vašu mašinu ili štampač: konture, zazore, minimalne mostove.",
        duration: "3–10 dana",
      },
      {
        number: "04",
        title: "Datoteka i podrška",
        description: "Predajemo datoteke u potrebnim formatima i ostajemo dostupni tokom prvog sečenja ili štampe.",
        duration: "korekcije uključene",
      },
    ],
  },

  why: {
    eyebrow: "Zašto Rezbajka",
    labelTitle: "Ukratko",
    labelText: "Tri stvari koje se ne menjaju od narudžbine do narudžbine — metal ili plastika.",
    points: [
      {
        title: "Nije šablon, već priča",
        description: "Svaka narudžbina dobija sopstveni motiv, a ne gotov uzorak iz kataloga — kao u priči o ogradi.",
      },
      {
        title: "Provereno na mašini",
        description: "Geometrija je proračunata za konkretan materijal i opremu, a ne „u vakuumu“.",
      },
      {
        title: "Odgovaramo za datoteku",
        description: "Ako deo ne nalegne od prvog puta, dovodimo ga do ispravnog stanja besplatno.",
      },
    ],
  },

  ctaForm: {
    eyebrow: "Započnimo projekat",
    titleBefore: "Recite nam šta",
    titleAccent: "isecamo",
    titleAfter: "",
    subtitle: "Fotografija, skica ili par rečenica — dovoljno da procenimo složenost i vratimo se sa ponudom.",
    fields: {
      name: "Ime",
      namePlaceholder: "Kako da vam se obratimo",
      contact: "Kontakt",
      contactPlaceholder: "Telegram, WhatsApp ili email",
      project: "O projektu",
      projectPlaceholder: "Šta želite da isečete ili odštampate",
      requiredError: "Popunite ovo polje",
    },
    categoryPrefill: {
      zabor: "Zanima me ograda — evo detalja: ",
      vorota: "Zanima me kapija — evo detalja: ",
      ekran: "Zanima me dekorativni ekran ili pregrada — evo detalja: ",
      upakovka: "Zanima me poklon ambalaža — evo detalja: ",
      interer: "Zanima me enterijerski objekat — evo detalja: ",
      figurki: "Zanima me figurica po meri — evo detalja: ",
    },
    submit: "Pošalji upit",
    submitting: "Šaljemo…",
    successTitle: "Upit je poslat",
    successText: "Odgovaramo u toku dana na kontakt koji ste naveli.",
    errorTitle: "Slanje nije uspelo",
    errorText: "Pokušajte ponovo ili nam pišite direktno na Telegram.",
    privacyNote: "Kontakt koristimo samo za odgovor na upit — bez newslettera.",
  },

  footer: {
    tagline: "Autorske datoteke za lasersko sečenje metala i 3D štampu.",
    contactsTitle: "Kontakt",
    email: "hello@rezbajka.example",
    messengers: [
      { href: "https://t.me/rezbajka", label: "Telegram" },
      { href: "https://wa.me/00000000000", label: "WhatsApp" },
    ],
    location: "Radimo na daljinu, na dva jezika",
    copyright: "© Rezbajka. Svi uzorci su autorski.",
  },
};
