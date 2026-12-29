import type { CategoryId } from "@/data/catalog";

export const ATELIER = {
  name: "Lunora",
  nameFa: "لونورا",
  nameEn: "LUNORA",
  whatsapp: "989121234567",
  phoneDisplay: "۰۹۱۲ ۱۲۳ ۴۵۶۷",
  email: "hello@lunora.ir",
  instagram: "lunora.shop",
  address: "تهران، زعفرانیه، خیابان مقدس اردبیلی",
  hours: "شنبه تا چهارشنبه، ۱۲ تا ۱۹، با هماهنگی",
  cardNumber: "6037 9919 0001 2345",
  cardName: "Lunora",
  freeShippingFrom: 6_000_000,
  postFee: 190_000,
  courierFee: 250_000,
};

export const PROVINCES = [
  "آذربایجان شرقی",
  "آذربایجان غربی",
  "اردبیل",
  "اصفهان",
  "البرز",
  "ایلام",
  "بوشهر",
  "تهران",
  "چهارمحال و بختیاری",
  "خراسان جنوبی",
  "خراسان رضوی",
  "خراسان شمالی",
  "خوزستان",
  "زنجان",
  "سمنان",
  "سیستان و بلوچستان",
  "فارس",
  "قزوین",
  "قم",
  "کردستان",
  "کرمان",
  "کرمانشاه",
  "کهگیلویه و بویراحمد",
  "گلستان",
  "گیلان",
  "لرستان",
  "مازندران",
  "مرکزی",
  "هرمزگان",
  "همدان",
  "یزد",
] as const;

export function isLocalProvince(province: string) {
  return province === "تهران" || province === "البرز";
}

export function whatsappLink(text: string) {
  return `https://wa.me/${ATELIER.whatsapp}?text=${encodeURIComponent(text)}`;
}

export type ShopCat = "all" | CategoryId;
export type ShopSort = "fresh" | "price-asc" | "price-desc";

export type ShopSearch = {
  cat: ShopCat;
  sort: ShopSort;
  q: string;
};

export const SHOP_ALL: ShopSearch = { cat: "all", sort: "fresh", q: "" };

export function shippingFee(subtotal: number, method: "post" | "courier") {
  if (subtotal <= 0) return 0;
  if (subtotal >= ATELIER.freeShippingFrom) return 0;
  return method === "courier" ? ATELIER.courierFee : ATELIER.postFee;
}
