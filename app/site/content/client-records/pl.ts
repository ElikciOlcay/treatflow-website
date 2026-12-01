import type { ClientRecordsContent } from "./types";

export const clientRecordsPl: ClientRecordsContent = {
  meta: {
    title: "Kartoteka klientów dla salonu kosmetycznego: karta klienta online",
    description:
      "Elektroniczna kartoteka klientów dla salonu kosmetycznego i gabinetu: karta klienta z historią zabiegów, notatkami i zdjęciami w jednym miejscu. Zgodnie z RODO, serwery w UE.",
    keywords: [
      "kartoteka klientów salon kosmetyczny",
      "zarządzanie klientami salon",
      "karta klienta salon kosmetyczny",
      "elektroniczna karta klienta",
      "CRM dla salonu kosmetycznego",
      "program historia zabiegów",
      "RODO dane klientów salon",
    ],
  },
  dates: { modified: "2026-12-01", published: "2024-06-01" },
  schema: {
    id: "kundenverwaltung",
    webPage: {
      name: "Kartoteka klientów dla salonu kosmetycznego: dane i historia",
      description:
        "Profesjonalna kartoteka klientów dla Twojego salonu kosmetycznego: historia zabiegów, notatki i zdjęcia w jednym miejscu. Zgodnie z RODO.",
    },
    software: {
      name: "Kartoteka klientów Treatflow",
      description: "Cyfrowa kartoteka klientów dla salonów kosmetycznych z historią zabiegów, notatkami i zdjęciami.",
      price: "39",
      currency: "EUR",
    },
  },
  breadcrumb: "Kartoteka klientów",
  hero: {
    eyebrow: "Cyfrowa kartoteka klientów",
    eyebrowIcon: "users",
    title: { before: "Wszystkie dane klientów w jednym ", highlight: "miejscu" },
    description: "Dowolna liczba kart klientów z historią, importem i wyszukiwarką. Zgodnie z RODO, na serwerach w UE.",
    chips: ["Zgodność z RODO", "Import danych", "Bez limitu klientów"],
    secondaryCta: { label: "Formularze online", href: { page: "forms" } },
    capsules: [
      {
        question: "Jaka aplikacja sprawdzi się do zarządzania klientami w salonie kosmetycznym?",
        answer:
          "Treatflow to kartoteka klientów stworzona dla salonów kosmetycznych: elektroniczne karty klientów, historia zabiegów, zdjęcia i przechowywanie danych w UE zgodnie z RODO. Wszystkie dane masz pod ręką na komputerze, tablecie i smartfonie. Wypróbuj 14 dni za darmo.",
      },
    ],
    image: {
      src: "/images/mockups/pl/kundenverwaltung-overview.png",
      alt: "Kartoteka klientów Treatflow – przegląd z wyszukiwarką i widokiem szczegółów",
    },
  },
  understand: {
    title: "Wszystkie dane klientów w jednym miejscu",
    description:
      "Profil każdego klienta z danymi kontaktowymi, historią zabiegów i zdjęciami – dostępny zawsze i na każdym urządzeniu.",
    items: [
      {
        icon: "shield",
        title: "Bezpiecznie i zgodnie z RODO",
        text: "Dane Twoich klientów są szyfrowane i przechowywane na serwerach w UE. Wnioski o dostęp do danych lub ich usunięcie zrealizujesz w każdej chwili.",
      },
      {
        icon: "upload",
        title: "Przenieś swoje dotychczasowe dane",
        text: "Masz już listę klientów? Po prostu zaimportuj ją jako plik CSV, na przykład wyeksportowany z Excela.",
      },
      {
        icon: "database",
        title: "Bez limitu klientów",
        text: "Niezależnie od tego, czy masz 50, czy 5000 klientów – bez limitu i bez dopłat za każdą kartę.",
      },
    ],
  },
  howItWorks: {
    description: "Trzy kroki do cyfrowej kartoteki klientów.",
    steps: [
      { title: "Dodaj lub zaimportuj klientów", text: "Twórz nowych klientów ręcznie lub zaimportuj dotychczasową listę jako plik CSV. Duplikaty są wykrywane automatycznie." },
      { title: "Uzupełnij kartę klienta", text: "Zapisuj w karcie dane kontaktowe, alergie, notatki i zdjęcia. Wypełnione formularze dodawane są automatycznie." },
      { title: "Wszystko gotowe na kolejną wizytę", text: "Przed zabiegiem otwórz kartę klienta – od razu widzisz, co zostało zrobione ostatnio i na co zwrócić uwagę." },
    ],
  },
  cards: {
    title: "Co otrzymujesz",
    description: "Cyfrowa kartoteka klientów bez ograniczeń – z importem, wyszukiwarką i zgodnością z RODO.",
    items: [
      { icon: "database", title: "Bez limitu klientów", text: "Tyle kart klientów, ile potrzebuje Twój salon – bez dopłat za każdą kartę.", points: ["Bez limitu klientów", "Zawsze szybko", "Automatyczne kopie zapasowe"] },
      { icon: "upload", title: "Import danych", text: "Przenieś dotychczasowe listy jako plik CSV – także wyeksportowane z Excela.", points: ["Import CSV", "Przypisywanie pól", "Wykrywanie duplikatów"] },
      { icon: "shield", title: "Zgodność z RODO", text: "Przechowywanie danych w UE, szyfrowanie, dostęp do danych i ich usunięcie na żądanie.", points: ["Serwery w UE", "Szyfrowanie", "Prawo do usunięcia danych"] },
      { icon: "search", title: "Szybka wyszukiwarka", text: "Znajdź kartę klienta po imieniu i nazwisku, numerze telefonu, adresie e-mail lub zabiegu – w kilka sekund.", points: ["Wyszukiwanie pełnotekstowe", "Filtry", "Sortowanie"] },
      { icon: "camera", title: "Zdjęcia i historia", text: "Zdjęcia przed i po oraz historia zabiegów bezpośrednio w karcie klienta, a nie w osobnych folderach.", points: ["Zdjęcia w karcie", "Historia zabiegów", "Notatki"] },
      { icon: "users", title: "Zawsze pod ręką", text: "W przeglądarce na smartfonie, tablecie i komputerze – bez instalowania dodatkowej aplikacji.", points: ["Smartfon", "Tablet przy fotelu zabiegowym", "Komputer"] },
      { icon: "mail", title: "E-maile do klientów", text: "Pisz prosto z profilu klienta – bez przechodzenia do programu pocztowego. W pakiecie Booking.", points: ["Dostarczono, otwarto, kliknięto", "Odpowiedzi w profilu", "Własny adres nadawcy"] },
      { icon: "clock", title: "Historia w profilu", text: "Wszystko, co się dotąd wydarzyło – od założenia profilu po ostatnią sprzedaż.", points: ["Od założenia do ostatniej sprzedaży", "E-maile i odpowiedzi", "W jednym miejscu"] },
      { icon: "calendar", title: "Szybki podgląd w kalendarzu", text: "Przy dodawaniu wizyty najważniejsze informacje o kliencie są tuż obok.", points: ["Telefon i e-mail jednym dotknięciem", "Notatki i ostatnie wizyty", "Ostatnie zabiegi z parametrami"] },
    ],
  },
  faq: {
    title: "Najczęstsze pytania o kartotekę klientów",
    items: [
      {
        question: "Jaka aplikacja sprawdzi się do zarządzania klientami w salonie kosmetycznym?",
        answer:
          "Treatflow to program do prowadzenia kartoteki klientów stworzony dla salonów kosmetycznych: elektroniczne karty klientów, historia zabiegów, zdjęcia, notatki i przechowywanie danych w UE zgodnie z RODO. Wypróbuj 14 dni za darmo.",
      },
      {
        question: "Czym jest cyfrowa kartoteka klientów dla salonu kosmetycznego?",
        answer:
          "Cyfrowa kartoteka klientów to program, który przechowuje w jednym miejscu wszystkie dane klientów, historię zabiegów, zdjęcia przed i po oraz notatki. W przeciwieństwie do papierowych kart jest zgodna z RODO, łatwa do przeszukiwania i dostępna z każdego urządzenia.",
      },
      {
        question: "Czy cyfrowa kartoteka klientów jest zgodna z RODO?",
        answer:
          "Tak. Treatflow przechowuje wszystkie dane klientów w formie zaszyfrowanej na serwerach w UE i spełnia wymogi RODO. Klienci mogą w każdej chwili uzyskać wgląd w swoje dane i zażądać ich usunięcia.",
      },
      {
        question: "Jakie informacje powinna zawierać karta klienta w salonie?",
        answer:
          "Profesjonalna karta klienta powinna zawierać dane kontaktowe, historię zabiegów, alergie i nietolerancje, zdjęcia przed i po, wypełnione formularze (wywiad, zgody), notatki oraz historię wizyt.",
      },
      {
        question: "Czy mogę zaimportować moje dotychczasowe dane klientów?",
        answer:
          "Tak. Treatflow importuje dane klientów z plików CSV – listy z Excela lub dotychczasowego programu wystarczy wyeksportować jako CSV. Podczas importu przypisujesz pola, a duplikaty są wykrywane.",
      },
      {
        question: "Czy Treatflow może wysyłać automatyczne wiadomości do moich klientów?",
        answer:
          "Tak. Treatflow ma wbudowane automatyczne wiadomości: przypomnienia o wizytach, życzenia urodzinowe i wiadomości po zabiegu, które budują lojalność klientów – bez dodatkowej pracy.",
      },
      {
        question: "Czy mogę pisać e-maile do klientów prosto z Treatflow?",
        answer:
          "Tak. W profilu klienta jest zakładka „E-maile”. Widzisz, czy wiadomość została dostarczona, otwarta lub kliknięta. Odpowiedzi pojawiają się w profilu i są dodatkowo przekazywane na Twój adres kontaktowy. Jako nadawcy używasz adresu Treatflow lub własnej domeny. Funkcja jest w pakiecie Booking.",
      },
    ],
  },
  related: {
    items: [
      { href: { page: "appointment-calendar" }, title: "Kalendarz wizyt", description: "Karta klienta otwierana prosto z wizyty" },
      { href: { page: "forms" }, title: "Formularze", description: "Formularze wywiadu trafiają do karty klienta" },
      { href: { page: "treatment-documentation" }, title: "Dokumentacja", description: "Historia w karcie klienta" },
    ],
  },
  cta: {
    title: "Czas na uporządkowaną kartotekę klientów?",
    description: "Wypróbuj 14 dni za darmo – bez podawania karty. Import, historia zabiegów i zgodność z RODO w jednej aplikacji.",
    secondary: { label: "Formularze online", href: { page: "forms" } },
  },
};
