import type { NewsletterContent } from "./types";

export const newsletterPl: NewsletterContent = {
  meta: {
    title: "Newsletter dla Salonów Kosmetycznych i Gabinetów",
    description:
      "Wysyłaj newslettery prosto z Treatflow: ponad 30 szablonów z Twoim logo i kolorami, grupy odbiorców, wysyłka od razu, zaplanowana lub automatyczna – z otwarciami, kliknięciami, rezerwacjami i przychodem dla każdej wysyłki.",
    keywords: [
      "newsletter salon kosmetyczny",
      "e-mail marketing salon kosmetyczny",
      "program do newslettera salon",
      "szablony newslettera beauty",
      "odzyskiwanie klientów e-mail",
      "e-mail urodzinowy salon",
      "Treatflow newsletter",
    ],
  },
  dates: { modified: "2026-12-01", published: "2026-12-01" },
  schema: {
    id: "newsletter",
    webPage: {
      name: "Newsletter dla Salonów Kosmetycznych i Gabinetów",
      description:
        "Twórz newslettery z szablonów, wysyłaj je do grup klientów i sprawdzaj otwarcia, kliknięcia, rezerwacje i przychód.",
    },
  },
  breadcrumb: "Newsletter",
  hero: {
    eyebrow: "Newsletter",
    eyebrowIcon: "mail",
    title: { before: "Newslettery, które ", highlight: "przynoszą rezerwacje" },
    description:
      "Wybierz szablon, wskaż odbiorców, wyślij. Potem zobaczysz, ile rezerwacji i jaki przychód przyniosła wysyłka.",
    chips: ["Ponad 30 szablonów", "Zaplanowane i automatyczne", "Wyniki aż do rezerwacji"],
    secondaryCta: { label: "Zobacz cennik", href: { page: "pricing" } },
    capsules: [
      {
        question: "Jak wysyłać newslettery do klientów?",
        answer:
          "W Treatflow wybierasz jeden z ponad 30 szablonów, edytujesz tekst i zdjęcia w edytorze blokowym i wskazujesz, kto dostanie wiadomość: wszyscy, którzy wyrazili zgodę, albo grupa, na przykład nowi klienci. Możesz wysłać od razu, o zaplanowanej porze lub automatycznie, na przykład w dniu urodzin.",
      },
      {
        question: "Ile kosztuje newsletter?",
        answer:
          "Newsletter to aplikacja, którą możesz dokupić do każdego pakietu: 9 € miesięcznie za 1000 e-maili, 19 € za 5000 lub 39 € za 15 000. Przez 14 dni testujesz za darmo z 250 e-mailami.",
      },
    ],
  },
  understand: {
    title: "Od szkicu do rezerwacji w jednym miejscu",
    description: "Klienci, usługi i wolne terminy już są w systemie – newsletter korzysta z nich bezpośrednio.",
    items: [
      {
        icon: "palette",
        title: "Gotowe w kilka minut",
        text: "Szablony na pory roku, święta, oferty, bony i nowości. Logo i kolory są już ustawione.",
      },
      {
        icon: "users",
        title: "Do właściwych klientów",
        text: "Wszyscy ze zgodą albo grupa: nowi klienci, urodziny, dawno nieobecni lub konkretna usługa.",
      },
      {
        icon: "trending-up",
        title: "Zobacz, co to dało",
        text: "Otwarcia, kliknięcia, rezerwacje i przychód dla każdego newslettera oraz łącznie w statystykach.",
      },
    ],
  },
  howItWorks: {
    description: "Trzy kroki do pierwszego newslettera.",
    steps: [
      { title: "Wybierz szablon", text: "Wybierz szablon i dopasuj bloki, takie jak tekst, zdjęcie, usługa czy kod rabatowy." },
      { title: "Wskaż odbiorców", text: "Wybierz wszystkich ze zgodą albo grupę. Osoby wypisane są zawsze pomijane." },
      { title: "Wyślij i sprawdź wyniki", text: "Wyślij od razu, zaplanuj lub zautomatyzuj, a potem sprawdź otwarcia, kliknięcia i rezerwacje." },
    ],
  },
  cards: {
    title: "Co dostajesz",
    description: "Tworzenie, wysyłka i wyniki – bez drugiego programu.",
    items: [
      {
        icon: "layout",
        title: "Szablony i edytor blokowy",
        text: "Ponad 30 szablonów, które dowolnie łączysz z blokami.",
        points: ["Nagłówek, tekst, zdjęcia, wideo", "Przycisk, link, formularz", "Usługa, wolne terminy, kod rabatowy"],
      },
      {
        icon: "users",
        title: "Grupy odbiorców",
        text: "Każdy newsletter trafia tylko do tych, których dotyczy.",
        points: ["Wszyscy ze zgodą", "Nowi klienci, urodziny, dawno nieobecni", "Według zarezerwowanej usługi"],
      },
      {
        icon: "send",
        title: "Od razu, zaplanowane lub automatyczne",
        text: "Ustawiasz raz, a wysyłka działa sama.",
        points: ["Dowolny termin wysyłki", "Urodziny, powitanie, „Tęsknimy”", "Test tematu w dwóch wersjach"],
      },
      {
        icon: "bar-chart",
        title: "Wyniki",
        text: "Każdy newsletter pokazuje, co przyniósł.",
        points: ["Otwarcia i kliknięcia", "Rezerwacje i przychód", "Łącznie w statystykach"],
      },
      {
        icon: "sparkles",
        title: "Pomysły od AI",
        text: "Trzy propozycje dopasowane do Twoich rezerwacji, pory roku i nadchodzących okazji.",
        points: ["Temat i tekst jako szkic", "Pasująca grupa odbiorców", "Działa też przez ChatGPT lub Claude"],
      },
      {
        icon: "shield-check",
        title: "Zgoda i wypisanie",
        text: "Wysyłka uwzględnia zgody Twoich klientów.",
        points: ["Link do wypisania w każdym e-mailu", "Osoby wypisane zawsze pomijane", "Informacja prawna przy klientach bez zgody"],
      },
    ],
  },
  faq: {
    title: "Najczęstsze pytania o newsletter",
    items: [
      {
        question: "Ile kosztuje newsletter w Treatflow?",
        answer:
          "Są trzy rozmiary: S z 1000 e-maili za 9 € miesięcznie, M z 5000 e-maili za 19 € i L z 15 000 e-maili za 39 €. Przy płatności rocznej to 97 €, 205 € lub 421 €. Jeśli w danym miesiącu zabraknie limitu, dokupisz 1000 e-maili za 5 €. Wszystkie ceny netto.",
      },
      {
        question: "Czy mogę przetestować newsletter za darmo?",
        answer:
          "Tak. Aplikacja jest bezpłatna przez 14 dni, w tym czasie możesz wysłać do 250 e-maili.",
      },
      {
        question: "W którym pakiecie dostępny jest newsletter?",
        answer:
          "Aplikację możesz dokupić do pakietu Basic i Booking. W pakiecie Basic nie ma bloków rezerwacji: przyciski prowadzą do połączenia telefonicznego lub do własnego linku. Własny adres nadawcy jest dostępny w pakiecie Booking.",
      },
      {
        question: "Kto dostaje mój newsletter?",
        answer:
          "Domyślnie wszyscy klienci, którzy wyrazili zgodę, albo ich grupa – na przykład nowi klienci, osoby obchodzące urodziny, dawno nieobecni lub klienci konkretnej usługi. Dotychczasowych klientów bez zgody możesz opcjonalnie dołączyć; Treatflow pokaże wtedy informację prawną. Kto się wypisał, nie dostanie już żadnego newslettera.",
      },
      {
        question: "Czy mogę wysyłać newslettery automatycznie?",
        answer:
          "Tak. Oprócz wysyłki od razu i zaplanowanej są automatyczne newslettery na urodziny, na powitanie nowych klientów i dla klientów, których dawno nie było.",
      },
      {
        question: "Jak sprawdzić, czy newsletter przyniósł rezerwacje?",
        answer:
          "Przy każdym newsletterze widzisz otwarcia, kliknięcia, rezerwacje i przychód z nich. W statystykach znajdziesz dane wszystkich newsletterów łącznie.",
      },
      {
        question: "Co robi AI w newsletterze?",
        answer:
          "Podsuwa trzy pomysły na newsletter dopasowane do Twoich rezerwacji, pory roku i okazji. Dzięki dostępowi dla asystentów AI możesz też tworzyć szkice bezpośrednio w ChatGPT lub Claude.",
      },
    ],
  },
  related: {
    items: [
      { href: { page: "messaging" }, title: "Przypomnienia", description: "E-maile przed wizytą" },
      { href: { page: "customer-workflows" }, title: "Automatyzacje dla klientów", description: "Opieka po zabiegu i powroty" },
      { href: { page: "client-records" }, title: "Kartoteka klientów", description: "Grupy i zgody" },
    ],
  },
  cta: {
    title: "Czas na pierwszy newsletter?",
    description: "Testuj 14 dni za darmo – z 250 e-mailami i wszystkimi szablonami.",
    secondary: { label: "Zobacz cennik", href: { page: "pricing" } },
  },
};
