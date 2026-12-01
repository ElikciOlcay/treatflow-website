import type { StatisticsContent } from "./types";

export const statisticsTr: StatisticsContent = {
  meta: {
    title: "Güzellik Salonları için İstatistik ve Raporlar",
    description:
      "Ciro, randevu, müşteri ve hizmetleri analiz edin: önceki dönemle karşılaştırmalı göstergeler, en yoğun gün ve saatler, gelmeme ve iptal oranları – her Treatflow paketine dahil.",
    keywords: [
      "güzellik salonu istatistik",
      "salon raporlama programı",
      "güzellik salonu ciro raporu",
      "salon doluluk oranı",
      "randevuya gelmeme oranı",
      "güzellik merkezi raporları",
      "Treatflow istatistikler",
    ],
  },
  dates: { modified: "2026-12-01", published: "2026-12-01" },
  schema: {
    id: "statistiken",
    webPage: {
      name: "Güzellik Salonları için İstatistik ve Raporlar",
      description:
        "Ciro, randevu, müşteri ve hizmetleri istediğiniz dönem için, önceki dönemle karşılaştırarak analiz edin.",
    },
  },
  breadcrumb: "İstatistikler",
  hero: {
    eyebrow: "İstatistikler",
    eyebrowIcon: "bar-chart",
    title: { before: "", highlight: "Kararları kolaylaştıran", after: " rakamlar" },
    description:
      "Ciro, doluluk, müşteriler ve hizmetler tek bakışta – istediğiniz dönem için ve önceki dönemle karşılaştırmalı.",
    chips: ["Serbest tarih aralığı", "Önceki dönemle karşılaştırma", "Her pakete dahil"],
    secondaryCta: { label: "Fiyatları gör", href: { page: "pricing" } },
    capsules: [
      {
        question: "Treatflow hangi raporları sunar?",
        answer:
          "Treatflow ciroyu, gerçekleşen randevuları, yeni ve tekrar gelen müşterileri, ortalama ciroyu, gelmeme ve iptal oranlarını ve kayıt altına alınan işlemlerin oranını gösterir. Ayrıca personele, haftanın gününe, saate, hizmete ve kategoriye göre dökümler vardır. Rakamlar randevularınızdan ve satışlarınızdan oluşur; ek bir giriş gerekmez.",
      },
    ],
  },
  understand: {
    title: "Neler olup bittiğini bilin",
    description: "Raporlar, Treatflow'da zaten yaptığınız işlemlerden oluşur.",
    items: [
      {
        icon: "trending-up",
        title: "Ciro göz önünde",
        text: "Günlük veya haftalık ciro, personele göre ve önceki dönemle karşılaştırmalı.",
      },
      {
        icon: "clock",
        title: "En yoğun zamanları görün",
        text: "Hangi günler ve saatler talep görüyor, nerede hâlâ boşluk var.",
      },
      {
        icon: "users",
        title: "Müşterilerinizi tanıyın",
        text: "Yeni ve tekrar gelen müşteriler, ayrıca en çok ciro getiren müşteriler.",
      },
    ],
  },
  howItWorks: {
    description: "Üç adımda raporunuz.",
    steps: [
      { title: "Dönemi seçin", text: "Bugün, son 7 veya 30 gün ya da kendi belirlediğiniz bir aralık." },
      { title: "Göstergeleri okuyun", text: "Her gösterge önceki döneme göre değişimi gösterir." },
      { title: "Ayrıntıya inin", text: "Randevular, müşteriler, hizmetler ve formlar sekmelerini açın." },
    ],
  },
  cards: {
    title: "Neler sunuyor",
    description: "Tüm raporlar tek yerde; tablo tutmanıza gerek yok.",
    items: [
      {
        icon: "bar-chart",
        title: "Göstergeler",
        text: "En önemli değerler en üstte.",
        points: ["Ciro ve ortalama ciro", "Gerçekleşen randevular", "Yeni ve tekrar gelen müşteriler"],
      },
      {
        icon: "calendar",
        title: "Randevular",
        text: "En yoğun zamanlar ve randevuların sonucu.",
        points: ["Güne ve saate göre", "Gelmeme ve iptal oranları", "Tüm randevuların durumu"],
      },
      {
        icon: "users",
        title: "Müşteriler",
        text: "Kim yeni, kim tekrar geliyor, kim en çok randevu alıyor.",
        points: ["Yeni ve tekrar gelen", "En çok ciro getiren müşteriler", "Personele göre ciro"],
      },
      {
        icon: "layers",
        title: "Hizmetler",
        text: "Cironuzu hangi hizmetler taşıyor.",
        points: ["Hizmete göre ciro", "Kategoriye göre pay", "Randevu sayısı"],
      },
      {
        icon: "clipboard-check",
        title: "İşlem kayıtları ve formlar",
        text: "İşlemler kayıt altında mı, formlar dolduruldu mu.",
        points: ["Kayıt altına alınan işlem oranı", "Form istatistikleri", "Eksikleri görün"],
      },
      {
        icon: "sparkles",
        title: "E-bülten ve yapay zekâ asistanları",
        text: "İhtiyacınız olan yerde ek rakamlar.",
        points: ["E-bülten: randevu ve ciro", "ChatGPT veya Claude'a soru sorun"],
      },
    ],
  },
  faq: {
    title: "İstatistikler hakkında sık sorulan sorular",
    items: [
      {
        question: "İstatistikler hangi pakete dahil?",
        answer:
          "İstatistikler Basic ve Booking paketlerine ek ücret olmadan dahildir.",
      },
      {
        question: "Treatflow ciroyu nasıl hesaplar?",
        answer:
          "Gerçekleşen randevulardan ve ürün satışlarından. İptal edilen ve gelinmeyen randevular hesaba katılmaz.",
      },
      {
        question: "Dönemleri karşılaştırabilir miyim?",
        answer:
          "Evet. Her gösterge, aynı uzunluktaki önceki döneme göre değişimi otomatik olarak gösterir.",
      },
      {
        question: "Personele göre ciroyu görebilir miyim?",
        answer:
          "Evet. Genel bakış, seçilen dönemde personele göre ciroyu gösterir.",
      },
      {
        question: "Rakamları yapay zekâ ile inceleyebilir miyim?",
        answer:
          "Evet. Yapay zekâ asistanı bağlantısıyla ChatGPT veya Claude ciro, doluluk ve randevularla ilgili soruları yanıtlar. Erişim yalnızca okuma amaçlıdır; tıbbi veriler Treatflow'da kalır.",
      },
    ],
  },
  related: {
    items: [
      { href: { page: "appointment-calendar" }, title: "Randevu takvimi", description: "Doluluğu gün gün yönetin" },
      { href: { page: "client-records" }, title: "Müşteri kayıtları", description: "Müşteri bazında geçmiş ve ciro" },
      { href: { page: "newsletter" }, title: "E-bülten", description: "E-bülten bazında randevu ve ciro" },
    ],
  },
  cta: {
    title: "Net rakamlara hazır mısınız?",
    description: "14 gün ücretsiz deneyin – istatistikler ilk günden dahil.",
    secondary: { label: "Fiyatları gör", href: { page: "pricing" } },
  },
};
