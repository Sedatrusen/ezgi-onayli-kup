import googleReviewsData from '../data/googleReviewsFallback.json';

// ============================================================
// SITE & YALOVA LOCAL SEO CONFIGURATION
// Özel domain alındığında:
//   1. DEFAULT_SITE_URL değerini gerçek domaininizle değiştirin
//   2. ALLOW_INDEXING değerini true yapın
// ============================================================

const DEFAULT_SITE_URL = 'https://diyetisyenezgionaylikup.com';

const rawEnvUrl =
  typeof import.meta !== 'undefined' && import.meta.env?.VITE_SITE_URL
    ? String(import.meta.env.VITE_SITE_URL)
    : '';

const rawEnvIndexing =
  typeof import.meta !== 'undefined' && import.meta.env?.VITE_ALLOW_INDEXING
    ? String(import.meta.env.VITE_ALLOW_INDEXING).toLowerCase()
    : '';

/** Arama motoru ve AI Search indekslemesi (canlı özel domainde açık). */
export const ALLOW_INDEXING = rawEnvIndexing === 'false' ? false : true;

export const SITE_URL = (rawEnvUrl || DEFAULT_SITE_URL).replace(/\/+$/, '');

export const SITE_CONFIG = {
  siteUrl: SITE_URL,
  brandName: 'Diyetisyen Ezgi Onaylı Küp',
  personName: 'Ezgi Onaylı Küp',
  jobTitle: 'Diyetisyen',
  locale: 'tr_TR',
  language: 'tr',
  phone: '+905542090903',
  phoneDisplay: '+90 (554) 209 09 03',
  whatsappUrl: 'https://wa.me/905542090903',
  email: 'dytezgionayli@gmail.com',
  instagramUrl: 'https://www.instagram.com/diyetisyenezgionayli/',
  instagramHandle: '@diyetisyenezgionayli',
  linkedinUrl: 'https://www.linkedin.com/in/ezgi-onayl%C4%B1-04308921b/',
  almaMater: {
    name: 'İstanbul Gelişim Üniversitesi',
    department: 'Beslenme ve Diyetetik (2015–2019)',
    url: 'https://www.gelisim.edu.tr/',
  },
  defaultOgImage: `${SITE_URL}/og-image.jpg`,
  address: {
    streetAddress: 'Bağlarbaşı Mah. Başçılar Sok. No:1 Daire:9 (Life 226)',
    addressLocality: 'Yalova',
    addressRegion: 'Yalova',
    postalCode: '77100',
    addressCountry: 'TR',
  },
  geo: {
    // Bağlarbaşı Mahallesi, Yalova Merkez
    latitude: 40.6486,
    longitude: 29.2772,
    region: 'TR-77',
    placename: 'Yalova',
  },
  mapsUrl:
    'https://www.google.com/maps/place//data=!4m2!3m1!1s0x14cafbc29aa9228d:0x46745fdc0ec1b70f',
  googleProfileUrl: 'https://share.google/rCPvv9EYYi97paeP6',
  featurableWidgetId: 'bb40c351-66f4-4a39-8f88-d37b86f41db0',
  featurableApiUrl:
    'https://api.featurable.com/v2/widgets/bb40c351-66f4-4a39-8f88-d37b86f41db0',
  googleRating: googleReviewsData.rating,
  googleReviewsCount: googleReviewsData.reviewsCount,
  areaServed: [
    'Yalova',
    'Yalova Merkez',
    'Çiftlikköy',
    'Çınarcık',
    'Altınova',
    'Termal',
    'Armutlu',
    'Türkiye',
  ],
  specialties: [
    'Yalova Diyetisyen',
    'Sürdürülebilir Kilo Yönetimi',
    'Yeme Davranışı Danışmanlığı',
    'Sağlıklı Beslenme Danışmanlığı',
    'Online Diyetisyen Danışmanlığı',
    'Akdeniz Tipi Beslenme',
    'Bariatrik ve Obezite Cerrahisi Beslenmesi',
    'Hekim Yönlendirmesiyle Tıbbi Beslenme Desteği',
    'Gebelik ve Emzirme Dönemi Beslenmesi',
    'Anne-Çocuk ve Adölesan Beslenmesi',
    'Sporcu Beslenmesi',
  ],
  servicesCatalog: [
    {
      name: 'Yalova Yüz Yüze Beslenme Danışmanlığı',
      description:
        "Yalova Merkez'de (Bağlarbaşı Mah., Life 226) kapsamlı değerlendirme, antropometrik ölçüm, kişiye özel beslenme planı ve düzenli takip.",
      area: 'Yalova (Merkez, Çiftlikköy, Çınarcık, Altınova, Termal, Armutlu)',
    },
    {
      name: 'Online Diyetisyen ve Beslenme Danışmanlığı',
      description:
        "Türkiye'nin her yerinden ve yurt dışından görüntülü görüşme, dijital beslenme geçmişi analizi, kişiye özel program ve mesajlaşma takibi.",
      area: 'Türkiye ve Yurt Dışı',
    },
    {
      name: 'Sürdürülebilir Kilo Yönetimi',
      description:
        'Yasaklayıcı şok diyetler yerine bilimsel temelli, günlük yaşama uyumlu ve kalıcı kilo yönetimi programları.',
      area: 'Yalova & Online',
    },
    {
      name: 'Yeme Davranışı ve Mindful Eating Danışmanlığı',
      description:
        'Duygusal yeme, açlık-tokluk farkındalığı ve beslenmede beden-zihin bütünlüğüne odaklanan danışmanlık süreci.',
      area: 'Yalova & Online',
    },
  ],
} as const;

export const YALOVA_FAQS = [
  {
    question: 'Yalova beslenme ve diyet danışmanlık ofisiniz nerede bulunuyor?',
    answer:
      "Danışmanlık ofisimiz Yalova Merkez'de, Bağlarbaşı Mahallesi Başçılar Sokak No:1 Daire:9 (Life 226) adresinde yer almaktadır. Yalova Merkez'in yanı sıra Çiftlikköy, Çınarcık, Termal ve Altınova'dan kolayca ulaşım sağlanabilmektedir.",
  },
  {
    question: "Yalova'da yüz yüze diyetisyen randevusu nasıl alabilirim?",
    answer:
      'Web sitemizdeki iletişim formundan, +90 (554) 209 09 03 numaralı telefon ve WhatsApp hattından ya da @diyetisyenezgionayli Instagram hesabı üzerinden ön bilgi ve randevu talebi oluşturabilirsiniz.',
  },
  {
    question: 'İlk yüz yüze beslenme danışmanlığı görüşmesinde neler yapılır?',
    answer:
      'İlk görüşmede sağlık geçmişiniz, kan bulgularınız, yeme davranışınız, günlük rutininiz ve hedefleriniz ayrıntılı olarak değerlendirilir; antropometrik ölçümleriniz alınarak tamamen yaşam tarzınıza uygun, yasaksız ve sürdürülebilir bir beslenme planı oluşturulur.',
  },
  {
    question: 'Yalova dışından online diyetisyen danışmanlığı alabilir miyim?',
    answer:
      "Evet. Yalova'daki danışmanlık ofisimizde yüz yüze görüşmelerin yanı sıra Türkiye'nin her yerinden ve yurt dışından danışanlarla görüntülü online beslenme danışmanlığı, kişiye özel program hazırlama ve düzenli takip desteği sunuyoruz.",
  },
  {
    question: 'Kısıtlayıcı diyet listeleri yerine nasıl bir yaklaşım uyguluyorsunuz?',
    answer:
      'Kısa vadeli ve yasaklayıcı şok diyetler yerine, yeme davranışında beden ve zihin bütünlüğünü merkeze alan, bilimsel temelli ve günlük hayata kolayca uyum sağlayan sürdürülebilir beslenme alışkanlıkları kazandırmayı hedefliyoruz.',
  },
];

export function buildCanonicalUrl(path = '/'): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  if (normalized === '/') {
    return `${SITE_URL}/`;
  }
  // GitHub Pages serves pre-rendered directory routes with a trailing slash (HTTP 200).
  // Matching the trailing slash eliminates 301 redirect loops in sitemap.xml & canonicals.
  return `${SITE_URL}${normalized.replace(/\/+$/, '')}/`;
}

export function buildMedicalBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalBusiness',
    '@id': `${SITE_URL}/#clinic`,
    name: `${SITE_CONFIG.brandName} — Yalova Beslenme ve Diyet Danışmanlık Ofisi`,
    alternateName: ['Yalova Diyetisyen Ezgi Onaylı Küp', 'Dyt. Ezgi Onaylı Küp'],
    description:
      "Yalova Merkez'de (Bağlarbaşı, Life 226) yüz yüze beslenme danışmanlığı ve Türkiye genelinde online diyetisyen hizmeti. Yeme davranışında beden ve zihin bütünlüğü, sürdürülebilir kilo yönetimi.",
    url: `${SITE_URL}/`,
    image: SITE_CONFIG.defaultOgImage,
    telephone: SITE_CONFIG.phone,
    email: SITE_CONFIG.email,
    medicalSpecialty: 'DietNutrition',
    priceRange: '₺₺',
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE_CONFIG.address.streetAddress,
      addressLocality: SITE_CONFIG.address.addressLocality,
      addressRegion: SITE_CONFIG.address.addressRegion,
      postalCode: SITE_CONFIG.address.postalCode,
      addressCountry: SITE_CONFIG.address.addressCountry,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: SITE_CONFIG.geo.latitude,
      longitude: SITE_CONFIG.geo.longitude,
    },
    hasMap: SITE_CONFIG.mapsUrl,
    areaServed: SITE_CONFIG.areaServed.map((name) => ({
      '@type': name === 'Türkiye' ? 'Country' : 'City',
      name,
    })),
    sameAs: [SITE_CONFIG.instagramUrl, SITE_CONFIG.googleProfileUrl],
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: SITE_CONFIG.googleRating,
      reviewCount: SITE_CONFIG.googleReviewsCount,
      bestRating: 5,
      worstRating: 1,
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Beslenme ve Diyetisyen Danışmanlığı Hizmetleri',
      itemListElement: SITE_CONFIG.servicesCatalog.map((svc) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: svc.name,
          description: svc.description,
        },
      })),
    },
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['.hero__title', '.hero__subtitle', '.faq-item__answer'],
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: SITE_CONFIG.phone,
      contactType: 'reservations',
      availableLanguage: ['Turkish'],
      areaServed: 'TR',
    },
  };
}

export function buildPersonSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${SITE_URL}/#person`,
    name: SITE_CONFIG.personName,
    honorificPrefix: 'Dyt.',
    jobTitle: 'Diyetisyen',
    description:
      "Yalova'da yüz yüze ve Türkiye genelinde online beslenme danışmanlığı sunan diyetisyen. Yeme davranışında beden ve zihin bütünlüğü ve sürdürülebilir kilo yönetimi.",
    url: buildCanonicalUrl('/hakkimda'),
    image: SITE_CONFIG.defaultOgImage,
    telephone: SITE_CONFIG.phone,
    email: SITE_CONFIG.email,
    sameAs: [SITE_CONFIG.instagramUrl, SITE_CONFIG.linkedinUrl, SITE_CONFIG.googleProfileUrl],
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: SITE_CONFIG.almaMater.name,
      sameAs: SITE_CONFIG.almaMater.url,
    },
    knowsAbout: SITE_CONFIG.specialties,
    worksFor: {
      '@id': `${SITE_URL}/#clinic`,
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE_CONFIG.address.streetAddress,
      addressLocality: SITE_CONFIG.address.addressLocality,
      addressRegion: SITE_CONFIG.address.addressRegion,
      postalCode: SITE_CONFIG.address.postalCode,
      addressCountry: SITE_CONFIG.address.addressCountry,
    },
  };
}

export function buildWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: SITE_CONFIG.brandName,
    alternateName: 'Yalova Diyetisyen Ezgi Onaylı Küp',
    url: `${SITE_URL}/`,
    inLanguage: 'tr-TR',
    publisher: {
      '@id': `${SITE_URL}/#clinic`,
    },
  };
}

export function buildBreadcrumbSchema(items: Array<{ name: string; path: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: buildCanonicalUrl(item.path),
    })),
  };
}

export function buildFaqSchema(faqs: Array<{ question: string; answer: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}
