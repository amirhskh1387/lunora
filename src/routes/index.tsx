import { createFileRoute, Link } from "@tanstack/react-router";
import { Clock, RotateCcw, Truck } from "lucide-react";
import { SHOP_ALL } from "@/data/atelier";
import { campaign, departments, products } from "@/data/catalog";
import { ProductCard } from "@/components/product-card";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Lunora — فروشگاه" },
      { name: "description", content: "Lunora، فروشگاه بدون محدودیت دسته. پوشاک، خانه، دیجیتال و بقیه." },
    ],
  }),
  component: Home,
});

function Home() {
  const fresh = products.slice(0, 8);

  return (
    <>
      <section className="grid lg:grid-cols-2">
        <div className="order-2 flex flex-col justify-end px-5 py-12 md:px-12 lg:order-1 lg:py-16">
          <p className="font-display text-xs tracking-brand text-moon">TEHRAN</p>
          <h1 className="mt-4 font-display text-6xl leading-none tracking-tight md:text-7xl">Lunora</h1>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-muted md:text-base">
            فروشگاهی برای همهٔ دسته‌ها. پوشاک، خانه، دیجیتال، زیبایی و هر چه بعداً اضافه شود؛ یک سبد، یک ارسال.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-6">
            <Link to="/shop" search={SHOP_ALL} className="inline-flex h-12 items-center bg-ink px-7 text-sm text-paper hover:bg-ink-soft">
              ورود به فروشگاه
            </Link>
            <Link to="/atelier" className="text-sm underline underline-offset-4">
              دربارهٔ Lunora
            </Link>
          </div>
        </div>
        <div className="relative order-1 min-h-96 lg:order-2">
          <img src={campaign.hero} alt={campaign.heroAlt} className="absolute inset-0 h-full w-full object-cover" />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-display text-3xl tracking-tight md:text-4xl">دسته‌ها</h2>
          <p className="text-xs text-muted">{departments.length} دسته، بدون سقف</p>
        </div>
        <div className="mt-8 grid grid-cols-2 border-s border-t border-line md:grid-cols-4">
          {departments.map((department, index) => (
            <Link
              key={department.id}
              to="/shop"
              search={{ cat: department.id, sort: "fresh", q: "" }}
              className="group flex min-h-28 flex-col justify-between border-e border-b border-line p-4 transition-colors hover:bg-white"
            >
              <span className="font-display text-xs tabular-nums text-muted">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="mt-6 flex items-end justify-between gap-2">
                <span className="text-sm">{department.label}</span>
                <span className="text-xs text-muted">{"soon" in department && department.soon ? "به‌زودی" : "موجود"}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-white">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
          <div className="mb-10 flex items-end justify-between">
            <h2 className="font-display text-3xl tracking-tight md:text-4xl">تازه‌ها</h2>
            <Link to="/shop" search={SHOP_ALL} className="text-sm underline underline-offset-4">
              همه
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-4 md:gap-x-6">
            {fresh.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-5 py-16 sm:grid-cols-3 md:px-8 md:py-20">
        <div className="flex gap-3 text-sm">
          <Truck className="mt-0.5 size-5 shrink-0" strokeWidth={1.5} />
          <p>ارسال به سراسر ایران. بالای شش میلیون تومان، رایگان.</p>
        </div>
        <div className="flex gap-3 text-sm">
          <Clock className="mt-0.5 size-5 shrink-0" strokeWidth={1.5} />
          <p>موجود تهران ۲ تا ۴ روز. کالاهای مبدأ ۱۰ تا ۱۸ روز.</p>
        </div>
        <div className="flex gap-3 text-sm">
          <RotateCcw className="mt-0.5 size-5 shrink-0" strokeWidth={1.5} />
          <p>پرداخت در محل برای تهران و کرج. بازگشت موجود تهران تا ۷ روز.</p>
        </div>
      </section>
    </>
  );
}
