import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent, type ReactNode } from "react";
import { toast } from "sonner";
import { ATELIER, isLocalProvince, PROVINCES, SHOP_ALL, shippingFee, whatsappLink } from "@/data/atelier";
import { getProduct } from "@/data/catalog";
import { normalizePhone, normalizePostal, toman } from "@/lib/format";
import { btnInk, btnLine, fieldClass } from "@/lib/ui";
import { cartSubtotal, useShop, type Customer, type Order } from "@/lib/store";

export const Route = createFileRoute("/checkout")({
  head: () => ({ meta: [{ title: "تسویه — Lunora" }] }),
  component: CheckoutPage,
});

type Pay = Order["payment"];
type Ship = Order["shipping"];

const emptyCustomer = {
  name: "",
  phone: "",
  province: "",
  city: "",
  address: "",
  postal: "",
};

function makeId() {
  return `LN-${Math.floor(1000 + Math.random() * 9000)}`;
}

function validateCustomer(form: typeof emptyCustomer) {
  const errors: Partial<Record<keyof Customer, string>> = {};
  if (form.name.trim().length < 3) errors.name = "نام را کامل بنویسید.";
  if (!/^09\d{9}$/.test(normalizePhone(form.phone))) errors.phone = "موبایل را با ۰۹ و یازده رقم بنویسید.";
  if (!form.province) errors.province = "استان را انتخاب کنید.";
  if (form.city.trim().length < 2) errors.city = "شهر را بنویسید.";
  if (form.address.trim().length < 8) errors.address = "آدرس را دقیق‌تر بنویسید.";
  if (!/^\d{10}$/.test(normalizePostal(form.postal))) errors.postal = "کد پستی ده رقم است.";
  return errors;
}

function CheckoutPage() {
  const cart = useShop((state) => state.cart);
  const hydrated = useShop((state) => state.hydrated);
  const placeOrder = useShop((state) => state.placeOrder);
  const [step, setStep] = useState(1);
  const [form, setForm] = useState(emptyCustomer);
  const [errors, setErrors] = useState<Partial<Record<keyof Customer, string>>>({});
  const [shipping, setShipping] = useState<Ship>("post");
  const [payment, setPayment] = useState<Pay>("gateway");
  const [note, setNote] = useState("");
  const [paying, setPaying] = useState(false);
  const [done, setDone] = useState<Order | null>(null);

  const subtotal = cartSubtotal(cart);
  const fee = shippingFee(subtotal, shipping);
  const total = subtotal + fee;
  const local = isLocalProvince(form.province);

  function patch(partial: Partial<typeof emptyCustomer>) {
    setForm((current) => ({ ...current, ...partial }));
    if (partial.province && !isLocalProvince(partial.province)) {
      setShipping("post");
      setPayment((pay) => (pay === "cod" ? "gateway" : pay));
    }
  }

  async function place() {
    const lines = cart.flatMap((line) => {
      const product = getProduct(line.slug);
      if (!product) return [];
      return [{ slug: product.slug, name: product.name, qty: line.qty, size: line.size, price: product.price }];
    });
    if (lines.length === 0) return;
    if (payment === "gateway") {
      setPaying(true);
      await new Promise((resolve) => setTimeout(resolve, 900));
      setPaying(false);
    }
    const order: Order = {
      id: makeId(),
      createdAt: new Date().toISOString(),
      lines,
      customer: {
        ...form,
        name: form.name.trim(),
        phone: normalizePhone(form.phone),
        city: form.city.trim(),
        address: form.address.trim(),
        postal: normalizePostal(form.postal),
      },
      shipping,
      payment,
      note: note.trim(),
      subtotal,
      shippingFee: fee,
      total,
    };
    placeOrder(order);
    setDone(order);
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (step === 1) {
      const nextErrors = validateCustomer(form);
      setErrors(nextErrors);
      if (Object.keys(nextErrors).length > 0) return;
      setStep(2);
      return;
    }
    if (step === 2) {
      if (!local && (shipping === "courier" || payment === "cod")) return;
      setStep(3);
      return;
    }
    void place();
  }

  if (!hydrated) return <div className="min-h-screen" />;

  if (done) return <Receipt order={done} />;

  if (cart.length === 0) {
    return (
      <div className="mx-auto flex min-h-screen max-w-xl flex-col items-center justify-center px-6 text-center">
        <h1 className="font-display text-4xl">سبد خالی است</h1>
        <Link to="/shop" search={SHOP_ALL} className="mt-8 text-sm underline underline-offset-4">
          بازگشت به مجموعه
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto grid max-w-6xl gap-12 px-5 py-12 md:px-8 md:py-16 lg:grid-cols-[1.2fr_0.8fr]">
      <form onSubmit={onSubmit}>
        <p className="text-xs tracking-brand text-muted">۰{step} از ۰۳</p>
        <h1 className="mt-3 font-display text-5xl">
          {step === 1 ? "مشخصات" : step === 2 ? "ارسال و پرداخت" : "بازبینی"}
        </h1>

        {step === 1 ? (
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            <Field label="نام و نام خانوادگی" error={errors.name} className="sm:col-span-2">
              <input className={fieldClass} value={form.name} autoComplete="name" onChange={(event) => patch({ name: event.target.value })} />
            </Field>
            <Field label="موبایل" error={errors.phone}>
              <input className={fieldClass} value={form.phone} inputMode="tel" autoComplete="tel" placeholder="0912..." onChange={(event) => patch({ phone: event.target.value })} />
            </Field>
            <Field label="استان" error={errors.province}>
              <select className={fieldClass} value={form.province} onChange={(event) => patch({ province: event.target.value })}>
                <option value="">انتخاب استان</option>
                {PROVINCES.map((province) => (
                  <option key={province} value={province}>
                    {province}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="شهر" error={errors.city}>
              <input className={fieldClass} value={form.city} autoComplete="address-level2" onChange={(event) => patch({ city: event.target.value })} />
            </Field>
            <Field label="کد پستی" error={errors.postal}>
              <input className={fieldClass} value={form.postal} inputMode="numeric" autoComplete="postal-code" onChange={(event) => patch({ postal: event.target.value })} />
            </Field>
            <Field label="آدرس" error={errors.address} className="sm:col-span-2">
              <textarea
                className="min-h-24 w-full border-b border-line bg-transparent py-3 text-sm outline-none focus:border-ink"
                value={form.address}
                autoComplete="street-address"
                onChange={(event) => patch({ address: event.target.value })}
              />
            </Field>
          </div>
        ) : null}

        {step === 2 ? (
          <div className="mt-10 grid gap-10">
            <fieldset>
              <legend className="text-sm">ارسال</legend>
              <div className="mt-4 grid gap-3">
                <Choice
                  name="ship"
                  checked={shipping === "post"}
                  onChange={() => setShipping("post")}
                  title="پست پیشتاز"
                  detail={subtotal >= ATELIER.freeShippingFrom ? "رایگان" : toman(ATELIER.postFee)}
                />
                <Choice
                  name="ship"
                  checked={shipping === "courier"}
                  disabled={!local}
                  onChange={() => setShipping("courier")}
                  title="پیک تهران و کرج"
                  detail={local ? (subtotal >= ATELIER.freeShippingFrom ? "رایگان" : toman(ATELIER.courierFee)) : "فقط تهران و البرز"}
                />
              </div>
            </fieldset>
            <fieldset>
              <legend className="text-sm">پرداخت</legend>
              <div className="mt-4 grid gap-3">
                <Choice name="pay" checked={payment === "gateway"} onChange={() => setPayment("gateway")} title="درگاه بانکی" detail="شبیه‌سازی اتصال، بدون برداشت واقعی" />
                <Choice name="pay" checked={payment === "card"} onChange={() => setPayment("card")} title="کارت به کارت" detail={ATELIER.cardNumber} />
                <Choice
                  name="pay"
                  checked={payment === "cod"}
                  disabled={!local}
                  onChange={() => setPayment("cod")}
                  title="پرداخت در محل"
                  detail={local ? "هنگام تحویل" : "فقط تهران و البرز"}
                />
              </div>
            </fieldset>
            {payment === "card" ? (
              <div className="border border-line bg-ivory p-5 text-sm">
                <p>مبلغ را به نام {ATELIER.cardName} واریز کنید. آتلیه پس از دیدن رسید، ارسال را شروع می‌کند.</p>
                <p className="mt-3 font-display text-2xl tabular-nums tracking-wide">{ATELIER.cardNumber}</p>
                <button
                  type="button"
                  className="mt-4 text-sm underline underline-offset-4"
                  onClick={() => {
                    void navigator.clipboard.writeText(ATELIER.cardNumber);
                    toast("شماره کارت کپی شد");
                  }}
                >
                  کپی شماره
                </button>
              </div>
            ) : null}
            <label className="block">
              <span className="mb-2 block text-xs text-muted">یادداشت برای آتلیه</span>
              <textarea
                className="min-h-24 w-full border-b border-line bg-transparent py-3 text-sm outline-none focus:border-ink"
                value={note}
                onChange={(event) => setNote(event.target.value)}
              />
            </label>
          </div>
        ) : null}

        {step === 3 ? (
          <div className="mt-10 text-sm leading-relaxed">
            <p className="font-display text-3xl">{form.name}</p>
            <p className="mt-3 text-muted">
              {form.province}، {form.city}
              <br />
              {form.address}
              <br />
              {normalizePostal(form.postal)} · {normalizePhone(form.phone)}
            </p>
            <p className="mt-6">
              {shipping === "post" ? "پست پیشتاز" : "پیک تهران و کرج"} ·{" "}
              {payment === "gateway" ? "درگاه بانکی" : payment === "card" ? "کارت به کارت" : "پرداخت در محل"}
            </p>
            {note ? <p className="mt-3 text-muted">یادداشت: {note}</p> : null}
            <button type="button" className="mt-6 underline underline-offset-4" onClick={() => setStep(1)}>
              ویرایش مشخصات
            </button>
          </div>
        ) : null}

        <div className="mt-10 flex flex-wrap items-center gap-4">
          {step > 1 ? (
            <button type="button" className={btnLine} onClick={() => setStep((value) => value - 1)}>
              بازگشت
            </button>
          ) : null}
          <button type="submit" className={btnInk} disabled={paying}>
            {step < 3 ? "ادامه" : paying ? "در حال اتصال…" : "ثبت سفارش"}
          </button>
        </div>
        <p className="mt-6 max-w-md text-xs leading-relaxed text-muted">
          سفارش روی همین دستگاه ذخیره می‌شود تا درگاه بانکی واقعی وصل شود. پرداخت آزمایشی چیزی از حساب کم نمی‌کند.
        </p>
      </form>

      <aside className="h-fit border-t border-line pt-8 lg:border-t-0 lg:border-s lg:ps-10 lg:pt-0">
        <h2 className="font-display text-3xl">سفارش</h2>
        <ul className="mt-6 divide-y divide-line">
          {cart.map((line) => {
            const product = getProduct(line.slug);
            if (!product) return null;
            return (
              <li key={line.id} className="flex items-center justify-between gap-4 py-4 text-sm">
                <span>
                  {product.name}
                  {line.size ? ` · ${line.size}` : ""} × {line.qty}
                </span>
                <span className="tabular-nums">{toman(product.price * line.qty)}</span>
              </li>
            );
          })}
        </ul>
        <div className="mt-4 flex justify-between text-sm text-muted">
          <span>ارسال</span>
          <span className="tabular-nums">{fee === 0 ? "رایگان" : toman(fee)}</span>
        </div>
        <div className="mt-3 flex justify-between border-t border-line pt-4">
          <span>قابل پرداخت</span>
          <span className="font-display text-2xl tabular-nums">{toman(total)}</span>
        </div>
      </aside>
    </div>
  );
}

function Field({
  label,
  error,
  children,
  className,
}: {
  label: string;
  error?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <label className={className ?? ""}>
      <span className="mb-2 block text-xs text-muted">{label}</span>
      {children}
      {error ? <span className="mt-2 block text-xs">{error}</span> : null}
    </label>
  );
}

function Choice({
  name,
  title,
  detail,
  checked,
  disabled,
  onChange,
}: {
  name: string;
  title: string;
  detail: string;
  checked: boolean;
  disabled?: boolean;
  onChange: () => void;
}) {
  return (
    <label className={`flex min-h-14 items-center justify-between gap-4 border px-4 py-3 text-sm ${checked ? "border-ink" : "border-line"} ${disabled ? "opacity-40" : ""}`}>
      <span className="flex items-center gap-3">
        <input type="radio" name={name} checked={checked} disabled={disabled} onChange={onChange} className="accent-ink" />
        {title}
      </span>
      <span className="text-xs text-muted">{detail}</span>
    </label>
  );
}

function orderText(order: Order) {
  const ship = order.shipping === "post" ? "پست پیشتاز" : "پیک";
  const pay = order.payment === "cod" ? "پرداخت در محل" : order.payment === "card" ? "کارت به کارت" : "درگاه";
  return [
    `سلام Lunora، سفارش ${order.id}`,
    ...order.lines.map((line) => `${line.name}${line.size ? ` سایز ${line.size}` : ""} × ${line.qty}`),
    `جمع: ${toman(order.total)}`,
    `ارسال: ${ship}`,
    `پرداخت: ${pay}`,
    `${order.customer.name} · ${order.customer.phone}`,
    `${order.customer.province}، ${order.customer.city}، ${order.customer.address}، ${order.customer.postal}`,
    order.note ? `یادداشت: ${order.note}` : "",
  ]
    .filter(Boolean)
    .join("\n");
}

function Receipt({ order }: { order: Order }) {
  const text = orderText(order);
  return (
    <div className="mx-auto max-w-xl px-5 py-20 text-center md:py-28">
      <p className="text-xs tracking-brand text-brass">ثبت شد</p>
      <h1 className="mt-4 font-display text-5xl">{order.id}</h1>
      <p className="mt-6 text-sm leading-relaxed text-muted">
        آتلیه سفارش را روی همین دستگاه نگه داشته است. برای هماهنگی واقعی، خلاصه را در واتساپ بفرستید.
      </p>
      <p className="mt-8 font-display text-3xl tabular-nums">{toman(order.total)}</p>
      <div className="mt-10 flex flex-col gap-3">
        <a href={whatsappLink(text)} target="_blank" rel="noreferrer" className={btnInk}>
          ارسال خلاصه در واتساپ
        </a>
        <button
          type="button"
          className={btnLine}
          onClick={() => {
            void navigator.clipboard.writeText(text);
            toast("خلاصه سفارش کپی شد");
          }}
        >
          کپی خلاصه
        </button>
        <Link to="/orders" className="py-3 text-sm underline underline-offset-4">
          سفارش‌های ذخیره‌شده
        </Link>
      </div>
    </div>
  );
}
