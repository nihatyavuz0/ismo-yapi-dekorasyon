export const COMPANY = {
  name: "İSMO Yapı Dekorasyon",
  brandShort: "İSMO",
  legalName: "İSMO İnşaat — İsmail Acar",
  subtitle: "Mimarlık & İnşaat",
  foundedYear: 2015,
  city: "Bursa",
  address: "Bursa, Türkiye, 16050",
  phoneDisplay: "0536 546 55 54",
  phoneHref: "tel:+905365465554",
  whatsappDisplay: "+90 536 546 55 54",
  whatsappHref:
    "https://wa.me/905365465554?text=Merhaba%2C%20%C4%B0SMO%20Yap%C4%B1%20Dekorasyon%20hizmetleri%20hakk%C4%B1nda%20bilgi%20ve%20ke%C5%9Fif%20talebi%20i%C3%A7in%20yaz%C4%B1yorum.",
  email: "ismo05365465554@gmail.com",
  facebookUrl:
    "https://www.facebook.com/p/%C4%B0smo-yap%C4%B1-dekorasyon-100063722002902/",
  hours: "Sürekli Açık · 7/24 İletişim",
  logoPath: "/images/fb/logo.jpg",
} as const;

export interface HeroSlide {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  image: string;
  href: string;
  ctaLabel: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "anahtar-teslim",
    tag: "İSMO | BURSA",
    title: "İnce Düşünülmüş Yaşam Alanları",
    subtitle:
      "Bursa genelinde anahtar teslim tadilat, saten boya, alçı sıva ve iç mekan dekorasyon uygulamaları.",
    image: "/images/editorial/hero-living.jpg",
    href: "/projeler",
    ctaLabel: "Keşfet",
  },
  {
    id: "mantolama",
    tag: "DIŞ CEPHE & YALITIM",
    title: "Dış Cephe Mantolama ve Isı Yalıtım",
    subtitle:
      "Yapılarınıza değer ve enerji verimliliği kazandıran dış cephe ısı yalıtımı, sıva ve boya çözümleri.",
    image: "/images/editorial/hero-facade.jpg",
    href: "/hizmetler#mantolama",
    ctaLabel: "Keşfet",
  },
  {
    id: "isik-bandi",
    tag: "ASMA TAVAN & AYDINLATMA",
    title: "Asma Tavan ve Gizli Işık Bandı",
    subtitle:
      "Mekanlara ferahlık ve sade bir mimari derinlik katan alçıpan tavan ve gizli LED ışık bandı işçiliği.",
    image: "/images/editorial/hero-ceiling.jpg",
    href: "/hizmetler#isik-bandi",
    ctaLabel: "Keşfet",
  },
];

export interface ServiceItem {
  id: string;
  title: string;
  shortTitle: string;
  summary: string;
  details: string;
  scope: string[];
  image: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: "tadilat",
    title: "Anahtar Teslim Her Türlü Tadilat İşleri",
    shortTitle: "Anahtar Teslim Tadilat",
    summary:
      "Daire, müstakil ev ve ticari alanlarda kaba yapıdan son kat boyaya kadar planlı ve temiz yenileme.",
    details:
      "Mevcut mekanın keşfiyle başlayan süreçte tuğla duvar örme, elektrik ve tesisat altyapı hazırlığı, kaba ve ince sıva, zemin ve tavan uygulamaları tek elden koordine edilerek eksiksiz teslim edilir.",
    scope: [
      "Komple daire ve iş yeri tadilatı",
      "Duvar örme ve mekan bölme uygulamaları",
      "Tesisat hazırlık ve yüzey düzeltme",
      "Zamanında ve temiz anahtar teslim",
    ],
    image: "/images/editorial/hero-living.jpg",
  },
  {
    id: "saten-boya",
    title: "Saten Boya ve İç Cephe Uygulamaları",
    shortTitle: "Saten Boya",
    summary:
      "Pürüzsüz yüzey hazırlığı, astar ve çok katlı saten boya ile uzun ömürlü, silinebilir duvarlar.",
    details:
      "Boya uygulamasından önce tüm yüzeyler zımpara ve macun ile kontrol edilir, köşe ve tavan birleşimleri kusursuz hale getirilir. Mekan ışığına uygun renk ve kaliteli boya malzemeleriyle lekesiz sonuç sağlanır.",
    scope: [
      "Yüzey hazırlık, astar ve saten boya",
      "İç cephe renk yenileme ve tavan boyası",
      "Zemin ve mobilya koruma önlemleri",
      "Silinebilir, uzun ömürlü son kat işçilik",
    ],
    image: "/images/fb/project-2.jpg",
  },
  {
    id: "alci-siva",
    title: "Alçı Sıva, Kemerli Geçiş ve Dekoratif Çıtalama",
    shortTitle: "Alçı Sıva & Dekorasyon",
    summary:
      "Gönyesinde kara sıva, makine/el alçı sıva, kemerli kapı geçişleri ve ölçülü duvar çıta uygulamaları.",
    details:
      "İç mekanın kalitesini belirleyen en temel unsur duvar ve köşe düzgünlüğüdür. Kaba sıvadan saten alçıya, modern kemerli geçişlerden sade duvar çıta çerçevelerine kadar milimetrik işçilik uygulanır.",
    scope: [
      "Kaba alçı ve saten alçı sıva",
      "Kemerli alçıpan kapı ve hol geçişleri",
      "Dekoratif duvar çıtalama uygulamaları",
      "Köşe profili ve lazer terazi kontrolü",
    ],
    image: "/images/editorial/showcase-arch.jpg",
  },
  {
    id: "mantolama",
    title: "Dış Cephe Mantolama ve Isı Yalıtım Sistemleri",
    shortTitle: "Mantolama & Isı Yalıtım",
    summary:
      "Kışın ısı kaybını, yazın aşırı ısınmayı azaltan standartlara uygun dış cephe ısı yalıtım uygulamaları.",
    details:
      "Binaların dış cephesini iklim koşullarına karşı koruyan ısı yalıtım levhaları, dübelleme, fileli sıva ve dış cephe mineral kaplama/boya aşamaları eksiksiz uygulanarak yapı ömrü ve konforu artırılır.",
    scope: [
      "EPS / taşyünü dış cephe mantolama",
      "Fileli yapıştırma ve dış cephe sıvası",
      "Dekoratif dış cephe kaplama ve boya",
      "Müstakil villa ve apartman cephe yenileme",
    ],
    image: "/images/editorial/hero-facade.jpg",
  },
  {
    id: "isik-bandi",
    title: "Asma Tavan ve Gizli LED Işık Bandı Tasarımları",
    shortTitle: "Işık Bandı & Asma Tavan",
    summary:
      "Salon, antre ve ticari mekanlar için ölçülü alçıpan asma tavan, havuz tavan ve gizli LED ışık bandı.",
    details:
      "Gözü yormayan homojen ışık dağılımı sunan gizli ışık bantları, spot yerleşimleri ve kademeli alçıpan tavan sistemleri mekanın tavan yüksekliğine ve mimari oranlarına göre projelendirilir.",
    scope: [
      "Gizli LED ışık bandı ve havuz tavan",
      "Kademeli alçıpan asma tavan sistemleri",
      "Spot aydınlatma ve perde gizleme kanalı",
      "Konut ve mağaza tavan uygulamaları",
    ],
    image: "/images/fb/cover-tavan.jpg",
  },
];

export type ProjectCategory =
  | "Tümü"
  | "Asma Tavan & Işık Bandı"
  | "Alçı Sıva & Boya"
  | "Dış Cephe & Mantolama"
  | "Anahtar Teslim Tadilat";

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, "Tümü">;
  location: string;
  year: string;
  status: "Tamamlandı" | "Uygulama Aşaması";
  image: string;
  summary: string;
  isRealWork?: boolean;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "bursa-asma-tavan-led",
    title: "Kademeli Asma Tavan & Gizli Işık Bandı",
    category: "Asma Tavan & Işık Bandı",
    location: "Bursa",
    year: "2025",
    status: "Tamamlandı",
    image: "/images/fb/cover-tavan.jpg",
    summary:
      "Geniş salon ve ticari alan için kademeli alçıpan tavan, gömme spot yerleşimi ve sıcak tonlu gizli LED ışık bandı uygulaması.",
    isRealWork: true,
  },
  {
    id: "bursa-dis-cephe-mantolama",
    title: "İki Katlı Yapı Dış Cephe Mantolama",
    category: "Dış Cephe & Mantolama",
    location: "Bursa",
    year: "2026",
    status: "Tamamlandı",
    image: "/images/fb/reel-facade.jpg",
    summary:
      "Müstakil iki katlı yapıda ısı yalıtım mantolama, fileli dış sıva, beyaz ve antrasit cephe boya uygulaması.",
    isRealWork: true,
  },
  {
    id: "bursa-kemerli-gecis-siva",
    title: "Kemerli Alçıpan Geçiş & İnce Sıva",
    category: "Alçı Sıva & Boya",
    location: "Bursa",
    year: "2024",
    status: "Uygulama Aşaması",
    image: "/images/fb/project-1.jpg",
    summary:
      "İç mekan bölme duvarında özel form kemerli kapı geçişi, alçı sıva tesviyesi ve boya öncesi yüzey hazırlığı.",
    isRealWork: true,
  },
  {
    id: "bursa-saten-boya-iskele",
    title: "Yüksek Tavan Alçı Sıva & Saten Boya",
    category: "Alçı Sıva & Boya",
    location: "Bursa",
    year: "2024",
    status: "Uygulama Aşaması",
    image: "/images/fb/project-2.jpg",
    summary:
      "Geniş iç mekanda iskele kurulumu ile tam yüzey saten alçı çekimi, zımpara ve saten boya uygulaması.",
    isRealWork: true,
  },
  {
    id: "bursa-kemerli-duvar-uygulama",
    title: "Kaba Sıva & Kemer Form İşçiliği",
    category: "Alçı Sıva & Boya",
    location: "Bursa",
    year: "2024",
    status: "Uygulama Aşaması",
    image: "/images/fb/project-5.jpg",
    summary:
      "İç mekan kaba sıva uygulaması ve el işçiliği ile pürüzsüz kemerli geçiş formunun oluşturulması.",
    isRealWork: true,
  },
  {
    id: "bursa-kaba-tadilat-duvar",
    title: "İç Mekan Bölme Duvar & Alçı Sıva Hazırlığı",
    category: "Anahtar Teslim Tadilat",
    location: "Bursa",
    year: "2024",
    status: "Uygulama Aşaması",
    image: "/images/fb/project-3.jpg",
    summary:
      "Daire yenileme sürecinde iç mekan duvar düzeltme, kapı boşluğu düzenleme, tesisat kanalları ve ince sıva hazırlığı.",
    isRealWork: true,
  },
  {
    id: "bursa-modern-salon-tadilat",
    title: "Anahtar Teslim Salon Dekorasyon & Çıtalama",
    category: "Anahtar Teslim Tadilat",
    location: "Nilüfer, Bursa",
    year: "2025",
    status: "Tamamlandı",
    image: "/images/editorial/hero-living.jpg",
    summary:
      "Saten boya, sade duvar çıtalama, gizli ışık bandı tavan ve zemin yenileme ile komple salon dönüşümü.",
  },
  {
    id: "bursa-villa-cephe-yalitim",
    title: "Modern Konut Dış Cephe Isı Yalıtım",
    category: "Dış Cephe & Mantolama",
    location: "Osmangazi, Bursa",
    year: "2025",
    status: "Tamamlandı",
    image: "/images/editorial/hero-facade.jpg",
    summary:
      "Yüksek yalıtımlı dış cephe mantolama, mineral dokulu açık krem ve antrasit cephe uygulaması.",
  },
];

export interface ServicePointCard {
  id: string;
  title: string;
  category: string;
  region: string;
  address: string;
  hours: string;
  email: string;
  ctaLabel: string;
  ctaHref: string;
  isExternal?: boolean;
  isCallback?: boolean;
}

export const SERVICE_POINTS: ServicePointCard[] = [
  {
    id: "merkez-iletisim",
    title: "İSMO Yapı Merkez",
    category: "Genel İletişim",
    region: "Bursa Merkez",
    address: "Bursa, Türkiye · 16050\nİsmail Acar — Mimarlık & İnşaat",
    hours: "Sürekli Açık (7/24 Ulaşılabilir)",
    email: COMPANY.email,
    ctaLabel: `Ara: ${COMPANY.phoneDisplay}`,
    ctaHref: COMPANY.phoneHref,
  },
  {
    id: "whatsapp-kesif",
    title: "WhatsApp Keşif Hattı",
    category: "Hızlı Teklif",
    region: "Tüm Bursa",
    address:
      "Tadilat, boya, alçı veya mantolama için fotoğraf ve m² bilgisiyle hızlı ön bilgi alın.",
    hours: "Haftanın 7 Günü Aktif",
    email: COMPANY.whatsappDisplay,
    ctaLabel: "WhatsApp ile Yaz",
    ctaHref: COMPANY.whatsappHref,
    isExternal: true,
  },
  {
    id: "nilufer-osmangazi",
    title: "Nilüfer & Osmangazi",
    category: "İç Mekan & Tadilat",
    region: "Nilüfer / Osmangazi",
    address:
      "Anahtar teslim daire tadilatı, saten boya, alçı sıva, duvar çıtalama ve ışık bandı yerinde keşif.",
    hours: "Randevulu Ücretsiz Keşif",
    email: COMPANY.email,
    ctaLabel: "Keşif Talep Et",
    ctaHref: "#sizi-arayalim",
    isCallback: true,
  },
  {
    id: "yildirim-mudanya",
    title: "Yıldırım & Mudanya",
    category: "Dış Cephe & Mantolama",
    region: "Yıldırım / Mudanya",
    address:
      "Dış cephe mantolama, ısı yalıtım, apartman ve müstakil villa cephe yenileme uygulamaları.",
    hours: "Randevulu Ücretsiz Keşif",
    email: COMPANY.email,
    ctaLabel: "Keşif Talep Et",
    ctaHref: "#sizi-arayalim",
    isCallback: true,
  },
];

export const BURSA_DISTRICTS = [
  "Osmangazi",
  "Nilüfer",
  "Yıldırım",
  "Mudanya",
  "Gürsu",
  "Kestel",
  "Gemlik",
  "İnegöl",
  "Diğer / Bursa Geneli",
];
