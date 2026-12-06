import type { ImageMetadata } from "astro";
import heroSalonPlate from "../assets/shop/hero-salon-plate.jpg";
import plateSkinFade from "../assets/shop/plate-skin-fade.jpg";
import plateBeardRazor from "../assets/shop/plate-beard-razor.jpg";
import plateFamilyCuts from "../assets/shop/plate-family-cuts.jpg";
import plateWomensCurls from "../assets/shop/plate-womens-curls.jpg";
import plateLateHours from "../assets/shop/plate-late-hours.jpg";
import plateWilliamsonRd from "../assets/shop/plate-williamson-rd.jpg";

export const SHOP_IMAGES = {
  hero: heroSalonPlate,
  skinFade: plateSkinFade,
  beardRazor: plateBeardRazor,
  familyCuts: plateFamilyCuts,
  womensCurls: plateWomensCurls,
  lateHours: plateLateHours,
  williamsonRd: plateWilliamsonRd,
} as const;

export const BUSINESS = {
  name: "Ochoa Hair Salon",
  shortName: "Ochoa Salon",
  category: "Hair Salon & Barbershop",
  street: "3626 Williamson Rd",
  city: "Roanoke",
  state: "VA",
  zip: "24012",
  fullAddress: "3626 Williamson Rd, Roanoke, VA 24012",
  entranceNote: "Entrance located around the back of the building · Free parking",
  phoneDisplay: "(540) 526-5503",
  phoneHref: "tel:+15405265503",
  phoneE164: "+15405265503",
  lat: 37.3041591,
  lng: -79.945392,
  rating: "4.5",
  reviewCount: 103,
  paymentNote: "Cash Only",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Ochoa+Hair+Salon+3626+Williamson+Rd+Roanoke+VA+24012",
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=3626+Williamson+Rd,+Roanoke,+VA+24012",
  osmEmbedUrl:
    "https://www.openstreetmap.org/export/embed.html?bbox=-79.9514%2C37.3008%2C-79.9394%2C37.3075&layer=mapnik&marker=37.3041591%2C-79.9453920",
} as const;

export interface HoursRow {
  dayIndex: number;
  i18nKey: string;
  label: string;
  hours: string;
  isLateNight?: boolean;
}

export const HOURS_ROWS: HoursRow[] = [
  { dayIndex: 1, i18nKey: "dayMon", label: "Monday", hours: "9:00 AM – 7:30 PM" },
  { dayIndex: 2, i18nKey: "dayTue", label: "Tuesday", hours: "9:00 AM – 7:30 PM" },
  { dayIndex: 3, i18nKey: "dayWed", label: "Wednesday", hours: "9:00 AM – 7:30 PM" },
  { dayIndex: 4, i18nKey: "dayThu", label: "Thursday", hours: "9:00 AM – 7:30 PM" },
  { dayIndex: 5, i18nKey: "dayFri", label: "Friday", hours: "9:00 AM – 7:30 PM" },
  { dayIndex: 6, i18nKey: "daySat", label: "Saturday", hours: "9:00 AM – 9:00 PM", isLateNight: true },
  { dayIndex: 0, i18nKey: "daySun", label: "Sunday", hours: "9:00 AM – 9:00 PM", isLateNight: true },
];

export interface ServiceItem {
  id: string;
  categories: string;
  tagKey: string;
  tagDefault: string;
  nameKey: string;
  name: string;
  descKey: string;
  description: string;
  price: string;
  duration: string;
  optionValue: string;
  featured?: boolean;
}

export const SERVICES: ServiceItem[] = [
  {
    id: "skin-fade",
    categories: "fades",
    tagKey: "tagSignature",
    tagDefault: "Signature",
    nameKey: "srv1Name",
    name: "Skin Fade, Taper & Drop Fade",
    descKey: "srv1Desc",
    description:
      "Clean zero-fade, mid-drop, or low taper blended evenly into textured top work, finished with crisp ear and neckline detailing.",
    price: "$20 – $30",
    duration: "30 – 45 min",
    optionValue: "Skin Fade, Taper & Drop Fade",
  },
  {
    id: "cut-and-beard",
    categories: "fades beard",
    tagKey: "tagMostPopular",
    tagDefault: "Most Requested",
    nameKey: "srv2Name",
    name: "Full Cut & Beard Trim Combo",
    descKey: "srv2Desc",
    description:
      "Complete fade or scissor haircut paired with tapered beard shaping, symmetrical cheek lines, and a crisp razor edge-up.",
    price: "$30 – $40",
    duration: "45 – 55 min",
    optionValue: "Full Cut & Beard Trim Combo",
    featured: true,
  },
  {
    id: "beard-sculpt",
    categories: "beard",
    tagKey: "tagRazor",
    tagDefault: "Beard & Razor",
    nameKey: "srv3Name",
    name: "Beard Trim & Razor Line-Up",
    descKey: "srv3Desc",
    description:
      "Detailed beard grooming, sideburn fade-in, clean neck and mustache shaping, and sharp straight-razor edging.",
    price: "$15 – $20",
    duration: "20 – 25 min",
    optionValue: "Beard Trim & Razor Line-Up",
  },
  {
    id: "family-kids",
    categories: "family fades",
    tagKey: "tagFamily",
    tagDefault: "Family Favorite",
    nameKey: "srv4Name",
    name: "Kids’ & Family Cuts",
    descKey: "srv4Desc",
    description:
      "Patient, friendly cuts for boys, girls, and parents alike—tapers, trims, school-ready fades, and classic styles at honest neighborhood rates.",
    price: "$18 – $25",
    duration: "25 – 35 min",
    optionValue: "Kids' & Family Cuts",
  },
  {
    id: "womens-cut",
    categories: "salon family",
    tagKey: "tagSalon",
    tagDefault: "Full Salon",
    nameKey: "srv5Name",
    name: "Women’s Haircut & Layered Styling",
    descKey: "srv5Desc",
    description:
      "Precision women’s cuts, face-framing layers, dry or wet trims, and polished styling tailored to your natural hair movement.",
    price: "$25 – $40",
    duration: "35 – 50 min",
    optionValue: "Women's Haircut & Layered Styling",
  },
  {
    id: "curls-color-braids",
    categories: "salon",
    tagKey: "tagSpecialty",
    tagDefault: "Curls · Color · Braids",
    nameKey: "srv6Name",
    name: "Curly Styling, Color & Braiding",
    descKey: "srv6Desc",
    description:
      "Dedicated curly hair shaping, hair coloring services, and clean hair braiding. Bring reference photos for an exact consultation at the chair.",
    price: "By Consult",
    duration: "45 – 90+ min",
    optionValue: "Curly Styling, Color & Braiding",
  },
];

export interface GalleryPlate {
  id: string;
  image: ImageMetadata;
  category: "fades" | "beard" | "family" | "salon" | "shop";
  labelKey: string;
  label: string;
  captionKey: string;
  caption: string;
  alt: string;
}

export const GALLERY_PLATES: GalleryPlate[] = [
  {
    id: "plate-fade",
    image: plateSkinFade,
    category: "fades",
    labelKey: "galLabel1",
    label: "01 · Skin Fades & Tapers",
    captionKey: "galCap1",
    caption: "Plate 01 — Skin Fades & Clean Tapers: seamless zero-blends and sharp line-ups on Williamson Rd.",
    alt: "Monochrome and copper editorial style plate illustrating graduated skin fade and taper geometry for Ochoa Hair Salon",
  },
  {
    id: "plate-beard",
    image: plateBeardRazor,
    category: "beard",
    labelKey: "galLabel2",
    label: "02 · Beard & Straight Razor",
    captionKey: "galCap2",
    caption: "Plate 02 — Beard Sculpting & Razor Line-Ups: symmetrical cheek lines and crisp neckline finishes.",
    alt: "Monochrome and copper editorial style plate showcasing straight razor beard sculpting geometry",
  },
  {
    id: "plate-family",
    image: plateFamilyCuts,
    category: "family",
    labelKey: "galLabel3",
    label: "03 · Kids’ & Family Chairs",
    captionKey: "galCap3",
    caption: "Plate 03 — Kids' & Family Cuts: welcoming bilingual chairs for every generation in Roanoke.",
    alt: "Monochrome and copper editorial style plate highlighting family and kids haircuts in English and Spanish",
  },
  {
    id: "plate-salon",
    image: plateWomensCurls,
    category: "salon",
    labelKey: "galLabel4",
    label: "04 · Women’s, Curls & Braids",
    captionKey: "galCap4",
    caption: "Plate 04 — Women's Haircuts, Curly Styling, Hair Color & Braiding crafted at Ochoa Hair Salon.",
    alt: "Monochrome and copper editorial style plate representing women's styling, curly hair care, and hair braiding",
  },
  {
    id: "plate-hours",
    image: plateLateHours,
    category: "shop",
    labelKey: "galLabel5",
    label: "05 · Open Until 9 PM Weekends",
    captionKey: "galCap5",
    caption: "Plate 05 — Late-Night Weekend Hours: open Saturday & Sunday until 9:00 PM (Mon–Fri until 7:30 PM).",
    alt: "Editorial architectural clock plate highlighting Ochoa Hair Salon late-night 9 PM weekend closing hours",
  },
  {
    id: "plate-location",
    image: plateWilliamsonRd,
    category: "shop",
    labelKey: "galLabel6",
    label: "06 · 3626 Williamson Rd Guide",
    captionKey: "galCap6",
    caption: "Plate 06 — Arrival Guide: 3626 Williamson Rd NW, entrance around the back, cash-only heads-up.",
    alt: "Architectural corridor map plate for Ochoa Hair Salon at 3626 Williamson Rd, Roanoke, VA",
  },
];

export interface ReviewHighlight {
  id: string;
  badgeKey: string;
  badge: string;
  quoteKey: string;
  quote: string;
  authorKey: string;
  author: string;
  metaKey: string;
  meta: string;
}

export const REVIEW_HIGHLIGHTS: ReviewHighlight[] = [
  {
    id: "rev-kids",
    badgeKey: "rev1Badge",
    badge: "Family & Kids’ Cut",
    quoteKey: "rev1Quote",
    quote: "“My son looks so handsome with his fresh cut.”",
    authorKey: "rev1Author",
    author: "Roanoke Parent",
    metaKey: "rev1Meta",
    meta: "Verified Public Review · Kids’ Fade",
  },
  {
    id: "rev-jose",
    badgeKey: "rev2Badge",
    badge: "Detailed & Friendly",
    quoteKey: "rev2Quote",
    quote:
      "Clients regularly highlight Jose and the welcoming floor team for efficient, detailed cuts, consistent fades, and a friendly neighborhood vibe.",
    authorKey: "rev2Author",
    author: "Williamson Rd Regulars",
    metaKey: "rev2Meta",
    meta: "103+ Public Reviews · 4.5★ Rating",
  },
  {
    id: "rev-value",
    badgeKey: "rev3Badge",
    badge: "Honest Value & Tip",
    quoteKey: "rev3Quote",
    quote:
      "Known across Roanoke as a solid, budget-friendly local spot ($20–$25 basic cuts). Pro tip from regulars: bring a reference picture and cash.",
    authorKey: "rev3Author",
    author: "Roanoke Community",
    metaKey: "rev3Meta",
    meta: "Local Tip · Reference Photos Welcome",
  },
];
