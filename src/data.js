const img = (id, w = 900) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

const uid = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=160&q=80`;

export const FREE_SHIPPING = 1000000;
export const SHIPPING_FEE = 35000;

export const CATEGORIES = [
  { name: "Futbol", image: img("1574629810360-7efbbe195018", 1200) },
  { name: "Basketbol", image: img("1546519638-68e109498ffc", 900) },
  { name: "Fitnes", image: img("1583454110551-21f2fa2afe61", 900) },
  { name: "Yugurish", image: img("1461896836934-ffe607ba8211", 900) },
  { name: "Yoga", image: img("1518611012118-696072aa579a", 900) },
  { name: "Aksessuar", image: img("1523275335684-37898b6baf30", 900) },
];

export const PRODUCTS = [
  {
    id: "airstrike-pro",
    name: "AirStrike Pro",
    category: "Futbol",
    price: 1290000,
    oldPrice: 1690000,
    rating: 4.9,
    reviews: 128,
    image: img("1542291026-7eec264c27ff", 900),
    badge: "−24%",
    badgeType: "sale",
    sizes: ["40", "41", "42", "43", "44", "45"],
    desc: "Maydon uchun yaratilgan yengil krossovka. Flyknit ustki qatlam oyoqni nafas oldiradi, React ko'pik esa har bir qadamda energiya qaytaradi.",
  },
  {
    id: "velocity-match",
    name: "Velocity Match Ball",
    category: "Futbol",
    price: 389000,
    rating: 4.8,
    reviews: 96,
    image: img("1574629810360-7efbbe195018", 900),
    badge: "TOP",
    badgeType: "top",
    sizes: ["5"],
    desc: "FIFA standartlariga mos match to'pi. Termo-biriktirilgan panel va yuqori aniqlikdagi traektoriya — har bir uzatma aniq manzilga yetadi.",
  },
  {
    id: "court-master",
    name: "Court Master 7",
    category: "Basketbol",
    price: 459000,
    rating: 4.7,
    reviews: 74,
    image: img("1546519638-68e109498ffc", 900),
    badge: null,
    sizes: ["7"],
    desc: "Ichki va tashqi maydonlar uchun chidamli basketbol to'pi. Kompozit charm qoplama mukammal ushlashni ta'minlaydi.",
  },
  {
    id: "irongrip-dumbbell",
    name: "IronGrip 20 kg",
    category: "Fitnes",
    price: 749000,
    rating: 4.8,
    reviews: 63,
    image: img("1583454110551-21f2fa2afe61", 900),
    badge: null,
    sizes: null,
    desc: "Quyma temir gantel, silliqlangan tutqich va kauchuk qoplama. Uy mashg'ulotlari uchun ideal og'irlik.",
  },
  {
    id: "aerorun-flyknit",
    name: "AeroRun Flyknit",
    category: "Yugurish",
    price: 990000,
    oldPrice: 1250000,
    rating: 4.9,
    reviews: 112,
    image: img("1491553895911-0055eca6402d", 900),
    badge: "−21%",
    badgeType: "sale",
    sizes: ["39", "40", "41", "42", "43", "44"],
    desc: "Uzoq masofalarga mo'ljallangan yengil yugurish krossovkasi. Nafas oluvchi to'r va yumshoq to'liq uzunlikdagi amortizatsiya.",
  },
  {
    id: "zenflow-mat",
    name: "ZenFlow Pro Mat",
    category: "Yoga",
    price: 299000,
    rating: 4.9,
    reviews: 51,
    image: img("1518611012118-696072aa579a", 900),
    badge: "YANGI",
    badgeType: "new",
    sizes: null,
    desc: "Sirpanmaydigan TPU qoplamali professional yoga gilami. 6 mm qalinlik bo'g'imlarni himoya qiladi.",
  },
  {
    id: "pulse-x",
    name: "Pulse X Smartwatch",
    category: "Aksessuar",
    price: 1890000,
    oldPrice: 2190000,
    rating: 4.6,
    reviews: 87,
    image: img("1523275335684-37898b6baf30", 900),
    badge: "−14%",
    badgeType: "sale",
    sizes: null,
    desc: "Yurak urishi, uyqu va 40+ sport rejimini kuzatuvchi aqlli soat. 10 kunlik batareya va suvga chidamlilik.",
  },
  {
    id: "trailpack-28",
    name: "TrailPack 28L",
    category: "Aksessuar",
    price: 640000,
    rating: 4.7,
    reviews: 42,
    image: img("1553062407-98eeb64c6a62", 900),
    badge: null,
    sizes: null,
    desc: "Sport zali va sayohat uchun suv o'tkazmaydigan ryukzak. Alohida poyabzal bo'limi va ventilyatsiyali orqa panel.",
  },
  {
    id: "hiit-set",
    name: "HIIT Resistance Set",
    category: "Fitnes",
    price: 349000,
    rating: 4.5,
    reviews: 38,
    image: img("1517836357463-d25dfeac3438", 900),
    badge: "YANGI",
    badgeType: "new",
    sizes: null,
    desc: "5 xil qarshilikdagi elastik lentalar to'plami. Kuch, cho'zilish va reabilitatsiya mashqlari uchun.",
  },
  {
    id: "hypercourt-racket",
    name: "HyperCourt Racket",
    category: "Tennis",
    price: 1150000,
    rating: 4.8,
    reviews: 29,
    image: img("1622279457486-62dcc4a431d6", 900),
    badge: null,
    sizes: null,
    desc: "Grafit ramkali yengil tennis raketkasi. Katta sweet spot va mukammal nazorat — boshlovchilar va havaskorlar uchun.",
  },
  {
    id: "sprint-elite-tights",
    name: "Sprint Elite Tights",
    category: "Yugurish",
    price: 420000,
    oldPrice: 520000,
    rating: 4.7,
    reviews: 66,
    image: img("1483721310020-03333e577078", 900),
    badge: "−19%",
    badgeType: "sale",
    sizes: ["S", "M", "L", "XL"],
    desc: "Namlikni chiqaruvchi kompressiya tayts. Mushaklarni qo'llab-quvvatlaydi va harakat erkinligini saqlaydi.",
  },
  {
    id: "corebalance-ball",
    name: "CoreBalance Ball",
    category: "Fitnes",
    price: 210000,
    rating: 4.6,
    reviews: 33,
    image: img("1571019613454-1cb2f99b2d8b", 900),
    badge: null,
    sizes: null,
    desc: "Muvozanat va core mashqlari uchun katta fitnes to'pi. Portlashga chidamli material, nasos to'plamda.",
  },
];

export const BRANDS = [
  "Nike",
  "adidas",
  "PUMA",
  "Under Armour",
  "ASICS",
  "New Balance",
  "Reebok",
  "Garmin",
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: "Aziza Karimova",
    role: "Marafon yuguruvchisi",
    avatar: uid("1494790108377-be9c29b29330"),
    text: "AeroRun krossovkalarini shu yerdan oldim. Yetkazib berish bir kunda keldi, sifati esa kutganimdan ham yaxshi. Endi barcha jihozlarimni SPORTZONE'dan olaman.",
  },
  {
    id: 2,
    name: "Jasur Toshmatov",
    role: "Futbol murabbiyi",
    avatar: uid("1500648767791-00dcc994a43e"),
    text: "Jamoam uchun to'plar va forma buyurtma qildim. Narxlar raqobatbardosh, mahsulotlar 100% original. Mijozlar bilan ishlash madaniyati ajoyib.",
  },
  {
    id: 3,
    name: "Malika Yusupova",
    role: "Fitnes murabbiyi",
    avatar: uid("1534528741775-53994a69daeb"),
    text: "Sayt juda qulay — kerakli mahsulotni bir necha soniyada topdim. Savat va to'lov jarayoni sodda, qo'llab-quvvatlash xizmati esa 24/7 javob beradi.",
  },
];

const fallbackSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800"><rect width="800" height="800" fill="#101216"/><circle cx="400" cy="400" r="150" fill="none" stroke="#c8ff3d" stroke-width="6" opacity="0.22"/><path d="M400 310v180M310 400h180" stroke="#c8ff3d" stroke-width="6" opacity="0.22"/></svg>`;

export const FALLBACK_IMG = `data:image/svg+xml,${encodeURIComponent(fallbackSvg)}`;

export function onImgError(event) {
  const el = event.currentTarget;
  if (el.dataset.fallback) return;
  el.dataset.fallback = "1";
  el.src = FALLBACK_IMG;
}

export function formatPrice(value) {
  return `${String(value).replace(/\B(?=(\d{3})+(?!\d))/g, " ")} so'm`;
}
