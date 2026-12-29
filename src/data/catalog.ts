export type Lead = "tehran" | "origin";

export const departments = [
  { id: "women", label: "پوشاک زنانه", image: "/catalog/dress.jpg", alt: "پیراهن بلند طوسی روشن" },
  { id: "men", label: "پوشاک مردانه", image: "/catalog/shirt.jpg", alt: "پیراهن سفید تا شده" },
  { id: "shoes", label: "کفش", image: "/catalog/sneaker.jpg", alt: "اسنیکر سفید مینیمال" },
  { id: "bags", label: "کیف", image: "/catalog/bag.jpg", alt: "کیف چرمی ذغالی" },
  { id: "beauty", label: "زیبایی", image: "/catalog/serum.jpg", alt: "سرم و کرم شیشه‌ای مات" },
  { id: "scent", label: "عطر", image: "/catalog/perfume.jpg", alt: "شیشهٔ عطر هندسی" },
  { id: "home", label: "خانه", image: "/catalog/vase.jpg", alt: "گلدان سرامیک سفید" },
  { id: "kitchen", label: "آشپزخانه", image: "/catalog/kettle.jpg", alt: "کتری برقی مشکی مات" },
  { id: "tech", label: "دیجیتال", image: "/catalog/headphones.jpg", alt: "هدفون سفید روگوشی" },
  { id: "watch", label: "ساعت و زیور", soon: true },
  { id: "kids", label: "کودک", soon: true },
  { id: "sport", label: "ورزش", soon: true },
  { id: "books", label: "کتاب و تحریر", soon: true },
  { id: "wellness", label: "سلامت", soon: true },
] as const;

export type CategoryId = (typeof departments)[number]["id"];

export const categoryLabel: Record<string, string> = Object.fromEntries(
  departments.map((item) => [item.id, item.label]),
);

export type Product = {
  slug: string;
  name: string;
  nameEn: string;
  price: number;
  category: CategoryId;
  origin: string;
  lead: Lead;
  leadTime: string;
  blurb: string;
  story: string;
  details: { label: string; value: string }[];
  image: string;
  alt: string;
  stock: number;
  sizes?: string[];
  sizeNote?: string;
};

export const products: Product[] = [
  {
    slug: "nora-dress",
    name: "پیراهن نورا",
    nameEn: "Nora",
    price: 3_450_000,
    category: "women",
    origin: "استانبول",
    lead: "origin",
    leadTime: "۱۰ تا ۱۸ روز کاری",
    blurb: "پیراهن پیراهنی بلند، برش تمیز، پارچهٔ سبک.",
    story: "یک تکه برای روز و عصر. بدون طرح اضافه. قد تا زیر زانو، یقهٔ باز و آستین مچی.",
    details: [
      { label: "جنس", value: "پنبه و الیاف تنفس‌پذیر" },
      { label: "قد", value: "حدود ۱۱۰ سانتی‌متر" },
      { label: "شستشو", value: "۳۰ درجه، پشت و رو" },
    ],
    image: "/catalog/dress.jpg",
    alt: "پیراهن بلند طوسی روشن",
    stock: 12,
    sizes: ["XS", "S", "M", "L"],
    sizeNote: "سایز M برای دور سینه ۹۲.",
  },
  {
    slug: "rain-shirt",
    name: "پیراهن راین",
    nameEn: "Rain",
    price: 2_280_000,
    category: "men",
    origin: "تهران",
    lead: "tehran",
    leadTime: "۲ تا ۴ روز کاری",
    blurb: "آکسفورد سفید، یقهٔ کلاسیک، مناسب هر روز.",
    story: "زیر کت یا تنها. پارچه کمی ضخیم است و بعد از شستشو فرم خود را نگه می‌دارد.",
    details: [
      { label: "جنس", value: "آکسفورد پنبه‌ای" },
      { label: "یقه", value: "کلاسیک" },
      { label: "شستشو", value: "۴۰ درجه" },
    ],
    image: "/catalog/shirt.jpg",
    alt: "پیراهن سفید تا شده",
    stock: 16,
    sizes: ["S", "M", "L", "XL"],
    sizeNote: "سایز L برای قد حدود ۱۸۲.",
  },
  {
    slug: "luna-sneaker",
    name: "اسنیکر لونا",
    nameEn: "Luna",
    price: 4_190_000,
    category: "shoes",
    origin: "پرتغال",
    lead: "origin",
    leadTime: "۱۰ تا ۱۸ روز کاری",
    blurb: "کفش چرم سفید، کف سبک، خط ساده.",
    story: "برای شهر. نه لوگو، نه جزئیات اضافه. با شلوار و پیراهن هر دو می‌نشیند.",
    details: [
      { label: "رویه", value: "چرم صاف" },
      { label: "کف", value: "لاستیک سبک" },
      { label: "قالب", value: "استاندارد، نه تنگ" },
    ],
    image: "/catalog/sneaker.jpg",
    alt: "اسنیکر سفید",
    stock: 10,
    sizes: ["38", "39", "40", "41", "42", "43", "44"],
    sizeNote: "اگر بین دو سایز هستید، بزرگ‌تر را بردارید.",
  },
  {
    slug: "arc-bag",
    name: "کیف آرک",
    nameEn: "Arc",
    price: 6_750_000,
    category: "bags",
    origin: "فلورانس",
    lead: "origin",
    leadTime: "۱۰ تا ۱۸ روز کاری",
    blurb: "کیف شانه‌ای ذغالی، برش هندسی، بند نازک.",
    story: "جا برای روزمره: کیف پول، تلفن، کلید. درش نرم می‌افتد و چرم با استفاده آرام‌تر می‌شود.",
    details: [
      { label: "چرم", value: "گوساله" },
      { label: "ابعاد", value: "۲۴ × ۱۵ × ۷ سانتی‌متر" },
      { label: "بند", value: "شانه‌ای" },
    ],
    image: "/catalog/bag.jpg",
    alt: "کیف چرمی ذغالی",
    stock: 7,
  },
  {
    slug: "clear-serum",
    name: "سرم کلیر",
    nameEn: "Clear",
    price: 1_980_000,
    category: "beauty",
    origin: "سئول",
    lead: "tehran",
    leadTime: "۲ تا ۴ روز کاری",
    blurb: "سرم صبح و کرم شب، بافت سبک، بدون عطر تند.",
    story: "دو ظرف برای یک عادت ساده. روی پوست چرب و مختلط آزمایش شده و لایهٔ چرب جا نمی‌گذارد.",
    details: [
      { label: "سرم", value: "۳۰ میلی‌لیتر" },
      { label: "کرم", value: "۵۰ میلی‌لیتر" },
      { label: "پوست", value: "انواع پوست" },
    ],
    image: "/catalog/serum.jpg",
    alt: "ست مراقبت پوست مات",
    stock: 20,
  },
  {
    slug: "luna-scent",
    name: "عطر لونا",
    nameEn: "Luna",
    price: 3_890_000,
    category: "scent",
    origin: "گراس",
    lead: "origin",
    leadTime: "۱۰ تا ۱۸ روز کاری",
    blurb: "رایحهٔ تمیز: چای سفید، مشک نرم، پوست مرکبات.",
    story: "شیشه هندسی و مایع روشن. برای پوست و برای اتاق، بدون شیرینی سنگین.",
    details: [
      { label: "حجم", value: "۵۰ میلی‌لیتر" },
      { label: "نت‌ها", value: "چای سفید، برگاموت، مشک" },
      { label: "ماندگاری", value: "حدود پنج ساعت" },
    ],
    image: "/catalog/perfume.jpg",
    alt: "شیشه عطر شفاف",
    stock: 14,
  },
  {
    slug: "hale-vase",
    name: "گلدان هاله",
    nameEn: "Hale",
    price: 1_640_000,
    category: "home",
    origin: "تهران",
    lead: "tehran",
    leadTime: "۲ تا ۴ روز کاری",
    blurb: "سرامیک مات سفید، فرم ساده، برای یک شاخه یا خالی.",
    story: "روی کنسول و میز کار می‌ایستد. لعاب یکدست است و لکهٔ آب را کمتر نشان می‌دهد.",
    details: [
      { label: "جنس", value: "سرامیک مات" },
      { label: "ارتفاع", value: "۲۸ سانتی‌متر" },
      { label: "دهانه", value: "حدود ۸ سانتی‌متر" },
    ],
    image: "/catalog/vase.jpg",
    alt: "گلدان سفید",
    stock: 9,
  },
  {
    slug: "line-kettle",
    name: "کتری لاین",
    nameEn: "Line",
    price: 2_740_000,
    category: "kitchen",
    origin: "توکیو",
    lead: "origin",
    leadTime: "۱۰ تا ۱۸ روز کاری",
    blurb: "کتری برقی مات، خاموش، ظرفیت یک لیتر.",
    story: "جوش آرام و بدنهٔ خنک‌شونده. برای آشپزخانه‌ای که وسیلهٔ براق نمی‌خواهد.",
    details: [
      { label: "ظرفیت", value: "۱ لیتر" },
      { label: "برق", value: "۲۲۰ ولت" },
      { label: "بدنه", value: "استیل با پوشش مات" },
    ],
    image: "/catalog/kettle.jpg",
    alt: "کتری مشکی مات",
    stock: 8,
  },
  {
    slug: "nova-phones",
    name: "هدفون نوا",
    nameEn: "Nova",
    price: 5_420_000,
    category: "tech",
    origin: "سئول",
    lead: "tehran",
    leadTime: "۲ تا ۴ روز کاری",
    blurb: "روگوشی سفید، حذف نویز، باتری حدود ۳۰ ساعت.",
    story: "سبک روی سر، تاشدنی داخل کیف. صدا متعادل است، نه بمِ اغراق‌شده.",
    details: [
      { label: "اتصال", value: "بلوتوث" },
      { label: "باتری", value: "حدود ۳۰ ساعت" },
      { label: "حذف نویز", value: "دارد" },
    ],
    image: "/catalog/headphones.jpg",
    alt: "هدفون سفید",
    stock: 11,
  },
];

export function getProduct(slug: string) {
  return products.find((item) => item.slug === slug);
}

export function leadLabel(lead: Lead) {
  return lead === "tehran" ? "موجود در تهران" : "ارسال از مبدأ";
}

export function relatedTo(slug: string, count = 3) {
  const current = getProduct(slug);
  if (!current) return products.slice(0, count);
  const same = products.filter((item) => item.category === current.category && item.slug !== slug);
  const rest = products.filter((item) => item.category !== current.category);
  return [...same, ...rest].slice(0, count);
}

export const campaign = {
  hero: "/catalog/hero.jpg",
  heroAlt: "اتاق روشن با نیمکت سفید، گلدان و چراغ نقره‌ای",
};
