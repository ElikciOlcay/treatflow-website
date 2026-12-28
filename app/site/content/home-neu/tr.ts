import type { HomeNeuContent } from "./types";

/** Yeni ana sayfa, Türkçe. */
export const homeNeuTr: HomeNeuContent = {
  hero: {
    rating: "Google'da",
    trust: "500'den fazla işletme Treatflow'a güveniyor",
    titleBefore: "Güzellik salonunuz için",
    titleHighlight: "yönetim programı",
    subtitle:
      "Randevular, online randevu, müşteri kartları, formlar ve işlem kayıtları. Hepsi tek uygulamada, randevu başına komisyon olmadan.",
    primaryCta: "14 gün ücretsiz deneyin",
    demoCta: "Demo talep edin",
    checks: "Kredi kartı gerekmez · 2 dakikada kurulum · Taahhüt yok · Birebir kurulum ve eğitim",
    toasts: [
      { title: "Yeni online randevu", text: "Hydrafacial Signature · Per 10:45" },
      { title: "Hatırlatma gönderildi", text: "e-posta ile · randevu onaylandı" },
      { title: "Form imzalandı", text: "Onam formu · müşteri kartına kaydedildi" },
    ],
    alts: {
      calendar: "Aurora salonunda personel sütunlu Treatflow randevu takvimi",
      phone: "Telefonda Treatflow: bugünkü randevularla gün özeti",
    },
  },

  stats: [
    { value: 500, suffix: "+", label: "işletme Treatflow'a güveniyor" },
    { value: 4.6, decimals: 1, label: "Google yıldızı" },
    { value: 0, prefix: "%", label: "randevu başına komisyon" },
    { value: 14, label: "gün ücretsiz deneme" },
  ],

  industries: {
    title: "Uygulama yapan işletmeler için geliştirildi",
    subtitle: "Cilt bakımı, lazer ya da kirpik: Treatflow hizmetlerinize, odalarınıza ve cihazlarınıza uyum sağlar.",
    altPrefix: "Treatflow:",
    items: {
      beauty: "Güzellik salonu",
      aesthetic: "Estetik ve medikal estetik",
      laser: "Lazer epilasyon",
      nails: "Tırnak stüdyosu",
      lashes: "Kirpik ve kaş",
      pmu: "Kalıcı makyaj",
      spa: "Spa ve wellness",
      massage: "Masaj",
      tattoo: "Dövme",
    },
  },

  trust: [
    { icon: "shield", label: "GDPR uyumlu" },
    { icon: "map", label: "AB sunucuları" },
    { icon: "sparkles", label: "Made in Austria" },
  ],

  pillars: {
    title: "Salonunuzun günlük işleri için ihtiyacınız olan her şey",
    subtitle: "Beş uygulama yerine bir uygulama. Hiçbir bilgiyi iki kez girmezsiniz.",
    items: [
      {
        title: "Düzenleyin",
        text: "Personel ve oda sütunlu takvim, vardiya planı, bekleme listesi ve her şeyin bir araya geldiği müşteri kartı.",
      },
      {
        title: "Büyüyün",
        text: "Komisyonsuz online randevu, otomatik hatırlatmalar, bültenler ve müşterilerinizi geri getiren otomasyonlar.",
      },
      {
        title: "Ölçün",
        text: "İstatistikler ve ciro özetiyle salonunuzun nasıl gittiğini her an görün.",
      },
    ],
  },

  features: [
    {
      visual: "booking",
      titleBefore: "Müşteriler",
      titleHighlight: "kendi randevusunu",
      titleAfter: " alır. Günün her saati.",
      subtitle: "Kendi randevu sayfanız: pazar yeri yok, randevu başına komisyon yok.",
      bullets: [
        "Instagram, Google ve web siteniz için randevu bağlantısı",
        "Gelmeyen müşterilere karşı otomatik e-posta hatırlatmaları",
        "Çok dilli randevu sayfası ve bekleme listesi",
      ],
      more: "Online randevu hakkında daha fazla",
      href: { page: "online-booking" },
      alts: ["Aurora salonunun hizmet seçimli randevu sayfası", "Telefonda online randevu: Hydrafacial Signature seçili"],
    },
    {
      visual: "records",
      titleBefore: "Tüm müşteriler, her işlem.",
      titleHighlight: "Tek bakışta.",
      subtitle: "Dijital müşteri kartı; fişleri, dosyaları ve kişisel telefondaki fotoğrafları ortadan kaldırır.",
      bullets: [
        "Anamnez ve onamlar dijital imzalanır, istenirse önceden bağlantıyla",
        "İşlemler parametreler, ürünler ve öncesi-sonrası fotoğraflarla kayıt altında",
        "İşlem notları için sesli not",
      ],
      more: "Müşteri kartı hakkında daha fazla",
      href: { page: "client-records" },
      alts: ["Treatflow müşteri listesi: arama ve son ziyaret", "Hydrafacial, lazer ve kalıcı makyaj için işlem şablonları"],
    },
    {
      visual: "forms",
      titleBefore: "Formlar ve onamlar",
      titleHighlight: "dijital imzalı",
      subtitle: "Anamnez ve onam formları randevudan önce müşteriye gider, imzalanınca doğrudan müşteri kartına düşer.",
      bullets: [
        "Formu bağlantıyla gönderin, müşteri telefonda veya tablette imzalasın",
        "Elektronik imza, arşivlenecek kâğıt yok",
        "Her şey otomatik olarak müşteri kartına kaydedilir",
      ],
      more: "Dijital formlar hakkında daha fazla",
      href: { page: "forms" },
      alts: ["Treatflow'da imzalı dijital anamnez formu"],
    },
  ],

  reviews: {
    title: "Treatflow'u seven işletmeler",
    subtitle: "Gerçek Google yorumları, Almancadan çevrildi.",
    starsLabel: "5 üzerinden 5 yıldız",
    items: [
      {
        title: "Fiyatı rakipsiz",
        text: "Treatflow, kliniğim için en iyi çözüm. Kullanımı çok kolay ve istediğim bir özellik bir gün içinde hayata geçirildi.",
        name: "Stefanie Ruschmann",
        studio: "Google yorumu",
      },
      {
        title: "Gerçekten yardımcı olan destek",
        text: "Fazlasıyla memnunuz. Destek ekibi harika, her zaman nazik ve çözüm odaklı. Kesinlikle tavsiye ederim.",
        name: "Velura Saarburg",
        studio: "Google yorumu",
      },
      {
        title: "Phorest'ten geçtim",
        text: "Phorest'te ayda yaklaşık 300 euro ödüyordum, Treatflow'da 100 euronun altındayım. Gönül rahatlığıyla tavsiye ederim.",
        name: "Sharon Ulbrich-Decker",
        studio: "Google yorumu",
      },
      {
        title: "İşi çok kolaylaştırıyor",
        text: "Treatflow'u yeni kullanmaya başladım ve şimdiden çok memnunum. İşi çok kolaylaştırıyor ve mevzuata uygun.",
        name: "Nadja Neumann",
        studio: "Google yorumu",
      },
      {
        title: "İsteğim özel olarak hayata geçirildi",
        text: "Bireysel ihtiyaçlara önem veriliyor. İstediğim bir özellik benim için özel olarak geliştirildi.",
        name: "Selina Klingshirn",
        studio: "Google yorumu",
      },
      {
        title: "İyi düşünülmüş bir konsept",
        text: "Kullanıcı dostu bir arayüz ve iyi düşünülmüş bir konsept. Her gün kullanıyorum ve çok memnunum.",
        name: "Pia Patricia",
        studio: "Google yorumu",
      },
    ],
    film: {
      caption: "Bir dakikada Treatflow",
      sub: "Treatflow ile salon günleriniz böyle görünür",
      label: "Ürün filmini oynat",
    },
  },

  support: {
    title: "Her şeyi kurar, sizi birebir eğitiriz",
    subtitle: "Her şeyi tek başınıza çözmek zorunda değilsiniz. Her şey yoluna girene kadar yanınızdayız.",
    items: [
      { icon: "user", title: "Birebir kurulum", text: "Treatflow'u sizinle birlikte kurarız: hizmetler, ekip, çalışma saatleri." },
      { icon: "presentation", title: "Birebir eğitim", text: "45-60 dakikalık online eğitimde size ve ekibinize başlangıç için gereken her şeyi gösteririz." },
      { icon: "truck", title: "Veri aktarımı", text: "Mevcut müşterilerinizi CSV dosyasıyla alan eşleştirme ve mükerrer kayıt tespitiyle aktarırsınız." },
      { icon: "headphones", title: "Sohbet ve e-posta desteği", text: "Treatflow'u bizzat geliştiren insanlardan." },
      { icon: "graduation", title: "Yardım ve Academy", text: "Kısa kılavuzlar ve videolar doğrudan uygulamada, sizin ve ekibiniz için." },
      { icon: "lightbulb", title: "Önerileriniz önemli", text: "Pek çok özellik, işletmeler istediği için doğdu." },
      { icon: "shield", title: "Güvenli ve GDPR uyumlu", text: "AB sunucularında şifreli veriler, ekibiniz için roller ve yetkiler." },
    ],
    note: "Kurulum ve eğitim, kurulum hizmetimizin bir parçasıdır (tek seferlik 299 €, KDV hariç).",
    demo: { title: "Kişisel demo", text: "Treatflow'u sizin iş akışlarınız üzerinden birlikte inceleriz.", cta: "Randevu seçin" },
    contact: { title: "İletişim", text: "Sorunuzu yazın, size kişisel olarak dönelim.", cta: "İletişime geç" },
  },

  pricing: {
    eyebrow: "Fiyatlar",
    title: "İşletmenizle birlikte büyüyen net fiyatlar",
    subtitle: "Randevu başına komisyon yok. İlk 100 işletmeye özel lansman fiyatı. 14 gün ücretsiz deneyin.",
    monthly: "Aylık",
    yearly: "Yıllık · −%10",
    includesLabel: "İçerir",
    basicTag: "Takvimsiz",
    popular: "En çok tercih edilen",
    basicIncludes: ["Müşteri kartları ve formlar", "Sesli notlu işlem kayıtları", "Öncesi-sonrası fotoğraflar", "E-posta desteği"],
    bookingIncludes: [
      "Basic'teki her şey",
      "Personel ve oda sütunlu takvim",
      "Komisyonsuz online randevu",
      "E-posta hatırlatmaları",
      "Öncelikli sohbet desteği",
    ],
    showList: "Tüm fiyat listesini göster",
    hideList: "Fiyat listesini gizle",
    compareTitle: "Paketleri karşılaştırın",
    groupBoth: "Her iki pakette",
    groupBookingOnly: "Booking'de ek olarak",
    included: "Dahil",
    notIncluded: "Dahil değil",
    vatAll: "Tüm fiyatlara KDV dahil değildir.",
  },

  cta: {
    title: "Salonunuzda daha az karmaşaya hazır mısınız?",
    subtitle: "Treatflow'u 14 gün ücretsiz deneyin. Kredi kartı gerekmez, istediğiniz zaman iptal edin.",
    primary: "Ücretsiz denemeye başlayın",
    demo: "Demo talep edin",
  },
};
