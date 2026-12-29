const FA = "۰۱۲۳۴۵۶۷۸۹";
const AR = "٠١٢٣٤٥٦٧٨٩";

export function toEnDigits(value: string) {
  return value.replace(/[۰-۹٠-٩]/g, (ch) => {
    const fa = FA.indexOf(ch);
    if (fa >= 0) return String(fa);
    const ar = AR.indexOf(ch);
    return ar >= 0 ? String(ar) : ch;
  });
}

export function toman(value: number) {
  return `${new Intl.NumberFormat("en-US").format(Math.round(value))} تومان`;
}

export function normalizePhone(raw: string) {
  let digits = toEnDigits(raw).replace(/[^\d+]/g, "");
  if (digits.startsWith("+98")) digits = `0${digits.slice(3)}`;
  else if (digits.startsWith("0098")) digits = `0${digits.slice(4)}`;
  else if (digits.startsWith("98") && digits.length === 12) digits = `0${digits.slice(2)}`;
  else if (digits.startsWith("9") && digits.length === 10) digits = `0${digits}`;
  return digits;
}

export function normalizePostal(raw: string) {
  return toEnDigits(raw).replace(/\D/g, "");
}

export function formatWhen(iso: string) {
  return new Date(iso).toLocaleDateString("fa-IR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
