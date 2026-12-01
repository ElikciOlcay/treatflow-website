import type { StatisticsContent } from "./types";

export const statisticsPl: StatisticsContent = {
  meta: {
    title: "Statystyki dla Salonów Kosmetycznych i Gabinetów",
    description:
      "Analizuj przychód, wizyty, klientów i usługi: wskaźniki w porównaniu z poprzednim okresem, najbardziej oblegane dni i godziny, nieobecności i odwołania – w każdym pakiecie Treatflow.",
    keywords: [
      "statystyki salon kosmetyczny",
      "raporty program dla salonu",
      "przychód salonu kosmetycznego",
      "obłożenie salonu",
      "nieodbyte wizyty",
      "wskaźniki salon beauty",
      "Treatflow statystyki",
    ],
  },
  dates: { modified: "2026-12-01", published: "2026-12-01" },
  schema: {
    id: "statistiken",
    webPage: {
      name: "Statystyki dla Salonów Kosmetycznych i Gabinetów",
      description:
        "Analizuj przychód, wizyty, klientów i usługi w dowolnym okresie, w porównaniu z poprzednim.",
    },
  },
  breadcrumb: "Statystyki",
  hero: {
    eyebrow: "Statystyki",
    eyebrowIcon: "bar-chart",
    title: { before: "Liczby, które ", highlight: "ułatwiają decyzje" },
    description:
      "Przychód, obłożenie, klienci i usługi w jednym miejscu – dla dowolnego okresu i w porównaniu z poprzednim.",
    chips: ["Dowolny zakres dat", "Porównanie z poprzednim okresem", "W każdym pakiecie"],
    secondaryCta: { label: "Zobacz cennik", href: { page: "pricing" } },
    capsules: [
      {
        question: "Jakie raporty oferuje Treatflow?",
        answer:
          "Treatflow pokazuje przychód, odbyte wizyty, nowych i powracających klientów, średni przychód, odsetek nieobecności i odwołań oraz udział udokumentowanych zabiegów. Do tego dochodzą zestawienia według pracownika, dnia tygodnia, godziny, usługi i kategorii. Dane pochodzą z wizyt i sprzedaży, bez dodatkowego wpisywania.",
      },
    ],
  },
  understand: {
    title: "Wiedz, co się dzieje",
    description: "Raporty powstają z tego, co i tak dzieje się w Treatflow.",
    items: [
      {
        icon: "trending-up",
        title: "Przychód pod kontrolą",
        text: "Przychód dziennie lub tygodniowo, według pracownika i w porównaniu z poprzednim okresem.",
      },
      {
        icon: "clock",
        title: "Poznaj najlepsze godziny",
        text: "Które dni tygodnia i godziny są oblegane, a gdzie jest jeszcze miejsce.",
      },
      {
        icon: "users",
        title: "Zrozum swoich klientów",
        text: "Nowi i powracający klienci oraz ci, którzy przynoszą największy przychód.",
      },
    ],
  },
  howItWorks: {
    description: "Trzy kroki do raportu.",
    steps: [
      { title: "Wybierz okres", text: "Dzisiaj, ostatnie 7 lub 30 dni albo własny zakres." },
      { title: "Sprawdź wskaźniki", text: "Każdy wskaźnik pokazuje zmianę względem poprzedniego okresu." },
      { title: "Zobacz szczegóły", text: "Otwórz zakładki wizyt, klientów, usług i formularzy." },
    ],
  },
  cards: {
    title: "Co dostajesz",
    description: "Wszystkie raporty w jednym miejscu, bez arkuszy kalkulacyjnych.",
    items: [
      {
        icon: "bar-chart",
        title: "Wskaźniki",
        text: "Najważniejsze wartości są na samej górze.",
        points: ["Przychód i średni przychód", "Odbyte wizyty", "Nowi i powracający klienci"],
      },
      {
        icon: "calendar",
        title: "Wizyty",
        text: "Kiedy jest największy ruch i jak kończą się wizyty.",
        points: ["Według dnia tygodnia i godziny", "Nieobecności i odwołania", "Status wszystkich wizyt"],
      },
      {
        icon: "users",
        title: "Klienci",
        text: "Kto jest nowy, kto wraca i kto rezerwuje najczęściej.",
        points: ["Nowi i powracający", "Klienci z największym przychodem", "Przychód według pracownika"],
      },
      {
        icon: "layers",
        title: "Usługi",
        text: "Które usługi odpowiadają za przychód.",
        points: ["Przychód według usługi", "Udział według kategorii", "Liczba wizyt"],
      },
      {
        icon: "clipboard-check",
        title: "Dokumentacja i formularze",
        text: "Czy zabiegi są udokumentowane, a formularze wypełnione.",
        points: ["Udział udokumentowanych zabiegów", "Statystyki formularzy", "Znajdź braki"],
      },
      {
        icon: "sparkles",
        title: "Newsletter i asystenci AI",
        text: "Dodatkowe liczby tam, gdzie ich potrzebujesz.",
        points: ["Newsletter: rezerwacje i przychód", "Zadawaj pytania w ChatGPT lub Claude"],
      },
    ],
  },
  faq: {
    title: "Najczęstsze pytania o statystyki",
    items: [
      {
        question: "W którym pakiecie są statystyki?",
        answer:
          "Statystyki są w pakietach Basic i Booking, bez dopłaty.",
      },
      {
        question: "Jak Treatflow liczy przychód?",
        answer:
          "Z odbytych wizyt i sprzedaży produktów. Wizyty odwołane i nieodbyte nie są wliczane.",
      },
      {
        question: "Czy mogę porównywać okresy?",
        answer:
          "Tak. Każdy wskaźnik automatycznie pokazuje zmianę względem poprzedniego okresu o tej samej długości.",
      },
      {
        question: "Czy widzę przychód według pracownika?",
        answer:
          "Tak. Przegląd pokazuje przychód według pracownika w wybranym okresie.",
      },
      {
        question: "Czy mogę analizować dane z pomocą AI?",
        answer:
          "Tak. Dzięki dostępowi dla asystentów AI ChatGPT lub Claude odpowiadają na pytania o przychód, obłożenie i rezerwacje. Dostęp jest tylko do odczytu, a dane medyczne zostają w Treatflow.",
      },
    ],
  },
  related: {
    items: [
      { href: { page: "appointment-calendar" }, title: "Kalendarz wizyt", description: "Zarządzaj obłożeniem na co dzień" },
      { href: { page: "client-records" }, title: "Kartoteka klientów", description: "Historia i przychód na klienta" },
      { href: { page: "newsletter" }, title: "Newsletter", description: "Rezerwacje i przychód z newslettera" },
    ],
  },
  cta: {
    title: "Czas na jasne liczby?",
    description: "Testuj 14 dni za darmo – statystyki są dostępne od pierwszego dnia.",
    secondary: { label: "Zobacz cennik", href: { page: "pricing" } },
  },
};
