import type { HomeNeuContent } from "./types";

/** Nowa strona główna, polski. */
export const homeNeuPl: HomeNeuContent = {
  hero: {
    rating: "w Google",
    trust: "Ponad 500 salonów ufa Treatflow",
    titleBefore: "Program dla Twojego",
    titleHighlight: "salonu kosmetycznego",
    subtitle:
      "Wizyty, rezerwacje online, kartoteka klientów, formularze i dokumentacja zabiegów. Wszystko w jednej aplikacji, bez prowizji od rezerwacji.",
    primaryCta: "Wypróbuj 14 dni za darmo",
    demoCta: "Umów prezentację",
    checks: "Bez podawania karty · Start w 2 minuty · Rezygnacja w każdej chwili · Osobista konfiguracja i szkolenie",
    toasts: [
      { title: "Nowa rezerwacja online", text: "Hydrafacial Signature · czw 10:45" },
      { title: "Przypomnienie wysłane", text: "e-mailem · wizyta potwierdzona" },
      { title: "Zaliczka wpłynęła", text: "40,00 € · płatność kartą" },
    ],
    alts: {
      calendar: "Kalendarz Treatflow z kolumnami pracowników w salonie Aurora",
      phone: "Treatflow na telefonie: przegląd dnia z dzisiejszymi wizytami",
    },
  },

  stats: [
    { value: 500, suffix: "+", label: "salonów ufa Treatflow" },
    { value: 4.6, decimals: 1, label: "gwiazdki w Google" },
    { value: 0, suffix: " %", label: "prowizji od rezerwacji" },
    { value: 14, label: "dni darmowego testu" },
  ],

  industries: {
    title: "Stworzony dla salonów wykonujących zabiegi",
    subtitle: "Zabieg na twarz, laser czy rzęsy: Treatflow dopasowuje się do Twoich usług, gabinetów i urządzeń.",
    altPrefix: "Treatflow dla",
    items: {
      beauty: "Salon kosmetyczny",
      aesthetic: "Estetyka i medycyna estetyczna",
      laser: "Depilacja laserowa",
      nails: "Salon paznokci",
      lashes: "Rzęsy i brwi",
      pmu: "Makijaż permanentny",
      spa: "Spa i wellness",
      massage: "Masaż",
      tattoo: "Tatuaż",
    },
  },

  trust: [
    { icon: "shield", label: "Zgodność z RODO" },
    { icon: "map", label: "Serwery w UE" },
    { icon: "sparkles", label: "Made in Austria" },
  ],

  pillars: {
    title: "Wszystko, czego Twój salon potrzebuje na co dzień",
    subtitle: "Jedna aplikacja zamiast pięciu. Nic nie wpisujesz dwa razy.",
    items: [
      {
        title: "Organizuj",
        text: "Kalendarz z kolumnami pracowników i gabinetów, grafik zmian, lista oczekujących i kartoteka klienta, w której wszystko się łączy.",
      },
      {
        title: "Rozwijaj się",
        text: "Rezerwacje online bez prowizji, automatyczne przypomnienia, newslettery i automatyzacje, które przyprowadzają klientów z powrotem.",
      },
      {
        title: "Zarabiaj",
        text: "Zaliczka lub płatność online przy rezerwacji dzięki Treatflow Pay oraz statystyki, które pokazują wyniki salonu.",
      },
    ],
  },

  features: [
    {
      visual: "booking",
      titleBefore: "Klienci rezerwują",
      titleHighlight: "sami",
      titleAfter: ". Całą dobę.",
      subtitle: "Własna strona rezerwacji, bez marketplace'u i bez prowizji od każdej wizyty.",
      bullets: [
        "Link do rezerwacji na Instagram, do Google i na Twoją stronę",
        "Automatyczne przypomnienia e-mailem przeciw nieodwołanym wizytom",
        "Zaliczka lub płatność online przy rezerwacji, jeśli chcesz",
      ],
      more: "Więcej o rezerwacjach online",
      href: { page: "online-booking" },
      alts: ["Strona rezerwacji salonu Aurora z wyborem usług", "Rezerwacja online na telefonie: wybrany Hydrafacial Signature"],
    },
    {
      visual: "records",
      titleBefore: "Wszyscy klienci, każdy zabieg.",
      titleHighlight: "Na jednym ekranie.",
      subtitle: "Cyfrowa kartoteka zastępuje kartoteki papierowe, segregatory i zdjęcia na prywatnym telefonie.",
      bullets: [
        "Wywiad i zgody podpisywane cyfrowo, także wcześniej przez link",
        "Zabiegi udokumentowane z parametrami, produktami i zdjęciami przed i po",
        "Notatki głosowe do dokumentacji zabiegu",
      ],
      more: "Więcej o kartotece klientów",
      href: { page: "client-records" },
      alts: ["Lista klientów w Treatflow z wyszukiwarką i ostatnią wizytą", "Szablony zabiegów: Hydrafacial, laser i makijaż permanentny"],
    },
    {
      visual: "forms",
      titleBefore: "Formularze i zgody",
      titleHighlight: "podpisane cyfrowo",
      subtitle: "Formularze wywiadu i zgody trafiają do klienta przed wizytą, a po podpisaniu prosto do jego kartoteki.",
      bullets: [
        "Wysyłka formularza linkiem, podpis na telefonie lub tablecie",
        "Podpis elektroniczny, koniec z segregatorami",
        "Wszystko zapisuje się automatycznie w kartotece klienta",
      ],
      more: "Więcej o formularzach cyfrowych",
      href: { page: "forms" },
      alts: ["Cyfrowy formularz wywiadu z podpisem w Treatflow"],
    },
  ],

  reviews: {
    title: "Salony, które kochają Treatflow",
    subtitle: "Prawdziwe opinie z Google, przetłumaczone z niemieckiego.",
    starsLabel: "5 z 5 gwiazdek",
    items: [
      {
        title: "Bezkonkurencyjna cena",
        text: "Treatflow to idealne rozwiązanie dla mojego gabinetu. Intuicyjna obsługa, a moja prośba o nową funkcję została zrealizowana w ciągu jednego dnia.",
        name: "Stefanie Ruschmann",
        studio: "Opinia z Google",
      },
      {
        title: "Wsparcie, które naprawdę pomaga",
        text: "Jesteśmy więcej niż zadowoleni. Wsparcie jest znakomite, zawsze miłe i nastawione na rozwiązania. Zdecydowanie polecam.",
        name: "Velura Saarburg",
        studio: "Opinia z Google",
      },
      {
        title: "Przejście z Phorestu",
        text: "W Phoreście płaciłam około 300 euro miesięcznie, w Treatflow poniżej 100. Polecam z czystym sumieniem.",
        name: "Sharon Ulbrich-Decker",
        studio: "Opinia z Google",
      },
      {
        title: "Ogromnie ułatwia pracę",
        text: "Używam Treatflow od niedawna i już jestem zachwycona. Ogromnie ułatwia pracę i jest zgodny z przepisami.",
        name: "Nadja Neumann",
        studio: "Opinia z Google",
      },
      {
        title: "Funkcja stworzona specjalnie dla mnie",
        text: "Zespół uwzględnia indywidualne potrzeby. Funkcja, o którą prosiłam, została wdrożona specjalnie dla mnie.",
        name: "Selina Klingshirn",
        studio: "Opinia z Google",
      },
      {
        title: "Przemyślana koncepcja",
        text: "Przyjazny interfejs i przemyślana koncepcja. Używam go codziennie i jestem bardzo zadowolona.",
        name: "Pia Patricia",
        studio: "Opinia z Google",
      },
    ],
    film: {
      caption: "Treatflow w minutę",
      sub: "Tak wygląda codzienność w salonie z Treatflow",
      label: "Odtwórz film o produkcie",
    },
  },

  support: {
    title: "Wszystko skonfigurujemy i osobiście Cię przeszkolimy",
    subtitle: "Nie musisz odkrywać wszystkiego na własną rękę. Jesteśmy z Tobą, aż wszystko zacznie działać.",
    items: [
      { icon: "user", title: "Osobista konfiguracja", text: "Konfigurujemy Treatflow razem z Tobą: usługi, zespół, godziny otwarcia." },
      { icon: "presentation", title: "Osobiste szkolenie", text: "W 45–60 minut pokażemy online Tobie i Twojemu zespołowi wszystko, czego potrzebujecie na start." },
      { icon: "truck", title: "Import danych", text: "Dotychczasowych klientów importujesz z pliku CSV, z przypisywaniem pól i wykrywaniem duplikatów." },
      { icon: "headphones", title: "Wsparcie na czacie i e-mailem", text: "Od ludzi, którzy sami tworzą Treatflow." },
      { icon: "graduation", title: "Pomoc i Academy", text: "Krótkie instrukcje i filmy prosto w aplikacji, dla Ciebie i Twojego zespołu." },
      { icon: "lightbulb", title: "Twoje potrzeby się liczą", text: "Wiele funkcji powstało, bo salony o nie prosiły." },
      { icon: "shield", title: "Bezpieczeństwo i RODO", text: "Zaszyfrowane dane na serwerach w UE, z rolami i uprawnieniami dla Twojego zespołu." },
    ],
    note: "Konfiguracja i szkolenie są częścią naszej usługi wdrożenia (jednorazowo 299 € netto).",
    demo: { title: "Osobista prezentacja", text: "Przejdziemy razem przez Treatflow, na przykładzie Twoich procesów.", cta: "Wybierz termin" },
    contact: { title: "Kontakt", text: "Napisz do nas, a odezwiemy się osobiście.", cta: "Przejdź do kontaktu" },
  },

  pricing: {
    eyebrow: "Cennik",
    title: "Uczciwe stałe ceny, które rosną razem z Twoim salonem",
    subtitle: "Bez prowizji od rezerwacji. 14 dni za darmo.",
    monthly: "Miesięcznie",
    yearly: "Rocznie · −10 %",
    includesLabel: "Zawiera",
    basicTag: "Bez kalendarza",
    popular: "Najpopularniejszy",
    basicIncludes: ["Kartoteka klientów i formularze", "Dokumentacja zabiegów z notatką głosową", "Zdjęcia przed i po", "Wsparcie e-mail"],
    bookingIncludes: [
      "Wszystko z pakietu Basic",
      "Kalendarz z kolumnami pracowników i gabinetów",
      "Rezerwacje online bez prowizji",
      "Przypomnienia e-mail",
      "Priorytetowe wsparcie na czacie",
    ],
    showList: "Pokaż pełny cennik",
    hideList: "Ukryj cennik",
    compareTitle: "Porównaj pakiety",
    groupBoth: "W obu pakietach",
    groupBookingOnly: "Dodatkowo w Booking",
    included: "Wliczone",
    notIncluded: "Niewliczone",
    vatAll: "Wszystkie ceny netto, bez VAT.",
  },

  cta: {
    title: "Gotowy na mniej chaosu w salonie?",
    subtitle: "Wypróbuj Treatflow 14 dni za darmo. Bez karty, rezygnacja w każdej chwili.",
    primary: "Zacznij darmowy test",
    demo: "Umów prezentację",
  },
};
