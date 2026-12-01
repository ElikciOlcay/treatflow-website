import type { NewsletterContent } from "./types";

export const newsletterTr: NewsletterContent = {
  meta: {
    title: "Güzellik Salonları ve Klinikler için E-Bülten",
    description:
      "E-bültenlerinizi doğrudan Treatflow'dan gönderin: logonuz ve renklerinizle 30'dan fazla şablon, alıcı grupları, hemen, planlı veya otomatik gönderim – açılma, tıklama, randevu ve ciro raporlarıyla.",
    keywords: [
      "güzellik salonu e-bülten",
      "güzellik salonu e-posta pazarlama",
      "salon bülten programı",
      "e-bülten şablonları güzellik",
      "müşteri geri kazanma e-posta",
      "doğum günü e-postası salon",
      "Treatflow e-bülten",
    ],
  },
  dates: { modified: "2026-12-01", published: "2026-12-01" },
  schema: {
    id: "newsletter",
    webPage: {
      name: "Güzellik Salonları ve Klinikler için E-Bülten",
      description:
        "Şablonlardan e-bülten hazırlayın, müşteri gruplarına gönderin; açılma, tıklama, randevu ve ciroyu takip edin.",
    },
  },
  breadcrumb: "E-bülten",
  hero: {
    eyebrow: "E-bülten",
    eyebrowIcon: "mail",
    title: { before: "", highlight: "Randevu getiren", after: " e-bültenler" },
    description:
      "Şablonu seçin, alıcıları belirleyin, gönderin. Ardından kaç randevu ve ne kadar ciro getirdiğini görün.",
    chips: ["30'dan fazla şablon", "Planlı ve otomatik", "Randevuya kadar ölçüm"],
    secondaryCta: { label: "Fiyatları gör", href: { page: "pricing" } },
    capsules: [
      {
        question: "Müşterilerime nasıl e-bülten gönderirim?",
        answer:
          "Treatflow'da 30'dan fazla şablondan birini seçer, metin ve görselleri blok düzenleyicide düzenler ve e-postayı kimin alacağını belirlersiniz: izin veren herkes ya da yeni müşteriler gibi bir grup. Hemen, planladığınız bir zamanda veya örneğin doğum gününde otomatik olarak gönderebilirsiniz.",
      },
      {
        question: "E-bülten ne kadar?",
        answer:
          "E-bülten, her pakete ekleyebileceğiniz bir uygulamadır: ayda 1.000 e-posta için 9 €, 5.000 için 19 €, 15.000 için 39 €. 250 e-posta ile 14 gün ücretsiz deneyebilirsiniz.",
      },
    ],
  },
  understand: {
    title: "Taslaktan randevuya, tek yerde",
    description: "Müşterileriniz, hizmetleriniz ve boş saatleriniz zaten hazır; e-bülten bunları doğrudan kullanır.",
    items: [
      {
        icon: "palette",
        title: "Birkaç dakikada hazır",
        text: "Mevsimler, özel günler, kampanyalar, hediye çekleri ve haberler için şablonlar. Logonuz ve renkleriniz önceden ayarlıdır.",
      },
      {
        icon: "users",
        title: "Doğru müşterilere",
        text: "İzin veren herkes ya da bir grup: yeni müşteriler, doğum günü olanlar, uzun süredir gelmeyenler veya belirli bir hizmeti alanlar.",
      },
      {
        icon: "trending-up",
        title: "Sonucu görün",
        text: "Her e-bülten için açılma, tıklama, randevu ve ciro; hepsi istatistiklerde bir arada.",
      },
    ],
  },
  howItWorks: {
    description: "Üç adımda ilk e-bülteniniz.",
    steps: [
      { title: "Şablon seçin", text: "Bir şablon seçin; metin, görsel, hizmet veya indirim kodu gibi blokları düzenleyin." },
      { title: "Alıcıları belirleyin", text: "İzin veren herkesi ya da bir grubu seçin. Abonelikten çıkanlar her zaman hariç tutulur." },
      { title: "Gönderin ve ölçün", text: "Hemen, planlı veya otomatik gönderin; ardından açılma, tıklama ve randevuları inceleyin." },
    ],
  },
  cards: {
    title: "Neler sunuyor",
    description: "Tasarlayın, gönderin, ölçün – ikinci bir programa gerek yok.",
    items: [
      {
        icon: "layout",
        title: "Şablonlar ve blok düzenleyici",
        text: "Bloklarla serbestçe birleştirebileceğiniz 30'dan fazla şablon.",
        points: ["Başlık alanı, metin, görsel, video", "Buton, bağlantı, form", "Hizmet, boş saatler, indirim kodu"],
      },
      {
        icon: "users",
        title: "Alıcı grupları",
        text: "Her e-bülten yalnızca ilgili kişilere gider.",
        points: ["İzin veren herkes", "Yeni müşteriler, doğum günü, uzun süredir gelmeyenler", "Alınan hizmete göre"],
      },
      {
        icon: "send",
        title: "Hemen, planlı veya otomatik",
        text: "Bir kez kurun, gönderim kendiliğinden ilerlesin.",
        points: ["Gönderim zamanını siz seçin", "Doğum günü, hoş geldiniz, “Sizi özledik”", "İki seçenekli konu satırı testi"],
      },
      {
        icon: "bar-chart",
        title: "Raporlar",
        text: "Her e-bülten ne kazandırdığını gösterir.",
        points: ["Açılma ve tıklama", "Randevu ve ciro", "İstatistiklerde bir arada"],
      },
      {
        icon: "sparkles",
        title: "Yapay zekâdan fikirler",
        text: "Randevularınıza, mevsime ve yaklaşan özel günlere uygun üç öneri.",
        points: ["Taslak olarak konu ve metin", "Uygun alıcı grubu", "ChatGPT veya Claude üzerinden de kullanılabilir"],
      },
      {
        icon: "shield-check",
        title: "İzin ve abonelikten çıkma",
        text: "Gönderim, müşterilerinizin verdiği izne göre yapılır.",
        points: ["Her e-postada abonelikten çıkma bağlantısı", "Abonelikten çıkanlar her zaman hariç", "İzni olmayan mevcut müşteriler için yasal uyarı"],
      },
    ],
  },
  faq: {
    title: "E-bülten hakkında sık sorulan sorular",
    items: [
      {
        question: "Treatflow'da e-bülten ne kadar?",
        answer:
          "Üç boyut var: S ayda 1.000 e-posta için 9 €, M 5.000 e-posta için 19 €, L 15.000 e-posta için 39 €. Yıllık ödemede 97 €, 205 € veya 421 €. Bir ayda kotanız yetmezse 5 € karşılığında 1.000 e-posta ekleyebilirsiniz. Fiyatlara KDV dahil değildir.",
      },
      {
        question: "E-bülteni ücretsiz deneyebilir miyim?",
        answer:
          "Evet. Uygulama 14 gün ücretsizdir; bu sürede 250 e-postaya kadar gönderebilirsiniz.",
      },
      {
        question: "E-bülten hangi pakette kullanılabilir?",
        answer:
          "Uygulamayı Basic ve Booking paketlerine ekleyebilirsiniz. Basic pakette randevu blokları yoktur: butonlar aramaya veya kendi bağlantınıza yönlendirir. Kendi gönderen adresiniz Booking paketinde kullanılabilir.",
      },
      {
        question: "E-bültenimi kimler alır?",
        answer:
          "Varsayılan olarak e-bülten almayı kabul eden tüm müşteriler ya da bunların bir grubu: örneğin yeni müşteriler, doğum günü olanlar, uzun süredir gelmeyenler veya belirli bir hizmeti alanlar. İzni olmayan mevcut müşterileri isteğe bağlı olarak dahil edebilirsiniz; Treatflow bu durumda yasal bir uyarı gösterir. Abonelikten çıkan kişiler bir daha e-bülten almaz.",
      },
      {
        question: "E-bültenleri otomatik gönderebilir miyim?",
        answer:
          "Evet. Hemen ve planlı gönderimin yanında doğum günü, yeni müşterilere hoş geldiniz ve uzun süredir gelmeyen müşteriler için otomatik e-bültenler vardır.",
      },
      {
        question: "Bir e-bültenin randevu getirip getirmediğini nasıl görürüm?",
        answer:
          "Her e-bülten için açılma, tıklama, randevu ve bunlardan gelen ciroyu görürsünüz. İstatistiklerde tüm e-bültenlerin değerleri bir arada yer alır.",
      },
      {
        question: "Yapay zekâ e-bültende ne yapar?",
        answer:
          "Randevularınıza, mevsime ve özel günlere uygun üç e-bülten fikri önerir. Yapay zekâ asistanı bağlantısıyla taslakları doğrudan ChatGPT veya Claude üzerinden de oluşturabilirsiniz.",
      },
    ],
  },
  related: {
    items: [
      { href: { page: "messaging" }, title: "Hatırlatmalar", description: "Randevu öncesi e-postalar" },
      { href: { page: "customer-workflows" }, title: "Müşteri otomasyonları", description: "Takip ve yeniden kazanım" },
      { href: { page: "client-records" }, title: "Müşteri kayıtları", description: "Gruplar ve izinler" },
    ],
  },
  cta: {
    title: "İlk e-bülteniniz için hazır mısınız?",
    description: "14 gün ücretsiz deneyin – 250 e-posta ve tüm şablonlarla.",
    secondary: { label: "Fiyatları gör", href: { page: "pricing" } },
  },
};
