// Every business fact on the site lives here. Items marked CONFIRM were taken from
// the client's own posters / Google profile and have not been confirmed with them.

export const SITE = {
  // The live domain (bought Oct 30 2026). Hard-coded on purpose: a bad NEXT_PUBLIC_SITE_URL variable in Cloudflare broke the build once.
  url: "https://producthousesa.com",

  nameAr: "مؤسسة بيت المنتج للتجارة", // Product House Trading Est.
  nameEn: "Product House Trading Est.",

  // Confirmed by the owner (Oct 2026).
  whatsapp: "966592112782",
  phoneDisplay: "+966 59 211 2782",
  phoneLocal: "059 211 2782",
  email: "sales@producthousetrading.com", // Existing Google Workspace mailbox, confirmed working.
  instagram: "product_house_trading_est",
  mapUrl: "https://maps.app.goo.gl/76URraF3QemUgAk8A",
  gaId: "G-XYP5LWH4RW", // Google Analytics 4 Measurement ID (G-XXXXXXXXXX). Empty = analytics off.
  geo: { lat: 24.6288804, lng: 46.7597082 }, // from the Google Maps listing

  // Address sent by the client (Nov 1 2026): Old Industrial Area, Al Owaidah. CONFIRM the Arabic spelling with the client.
  address: {
    ar: "الصناعية القديمة، العويدة، الرياض", // Old Industrial Area, Al Owaidah, Riyadh
    en: "Old Industrial Area, Al Owaidah, Riyadh",
  },
  hours: {
    ar: "من 8 صباحًا إلى 7 مساءً، الجمعة إجازة", // 8 AM to 7 PM, closed Friday
    en: "8 AM to 7 PM, closed Friday",
  },
  // Author shown on the blog articles (bylines, bio box and Article structured data). Staff member at the shop.
  author: {
    nameAr: "سهل", // Sahal
    nameEn: "Sahal",
    roleAr: "مختص قطع غيار", // Spare parts specialist
    roleEn: "Spare parts specialist",
    placeAr: "الخالدية، الرياض", // Al Khalidiyyah, Riyadh
    placeEn: "Al Khalidiyyah, Riyadh",
    years: 6,
    photo: "/img/sahal-sm.webp", // face crop, 320x320, for the bio box
    photoFull: "/img/sahal.webp", // 2048x2048, behind the shop counter; sent in the Person structured data
    photoAlt: {
      ar: "سهل خلف الكاونتر في مؤسسة بيت المنتج للتجارة، الرياض", // Sahal behind the counter at Product House Trading Est., Riyadh
      en: "Sahal behind the counter at Product House Trading Est., Riyadh",
    },
    bio: {
      ar: "لدى سهل ست سنوات من الخبرة في قطع غيار المعدات، عمل خلالها في عدة ورش وشركات ذات صلة قبل أن ينضم إلى مؤسسة بيت المنتج للتجارة. يساعد العملاء في تحديد القطعة الصحيحة من رقم القطعة أو لوحة البيانات أو الصورة. ومقرّه حي الخالدية في الرياض.", // Sahal has six years of experience in machinery spare parts, working in several related workshops and businesses before joining Product House Trading Est. He helps customers identify the right part from a part number, a data plate or a photo. He is based in the Al Khalidiyyah district of Riyadh.
      en: "Sahal has six years of experience in machinery spare parts, working in several related workshops and businesses before joining Product House Trading Est. He helps customers identify the right part from a part number, a data plate or a photo. He is based in Al Khalidiyyah, Riyadh.",
    },
  },
  vat: "310703724100003", // VAT registration certificate (ZATCA), effective 2021-09-01
  cr: "1010380995", // commercial registration, as printed on the same certificate
} as const;

export const LANGS = ["ar", "en"] as const;
export type Lang = (typeof LANGS)[number];
