import { createFileRoute, Link } from "@tanstack/react-router";
import { ATELIER, SHOP_ALL } from "@/data/atelier";
import { campaign, departments } from "@/data/catalog";
import { btnInk } from "@/lib/ui";

export const Route = createFileRoute("/atelier")({
  head: () => ({
    meta: [
      { title: "درباره — Lunora" },
      { name: "description", content: "Lunora فروشگاهی برای همهٔ دسته‌ها، مستقر در تهران." },
    ],
  }),
  component: AtelierPage,
});

function AtelierPage() {
  return (
    <>
      <section className="grid lg:grid-cols-2">
        <div className="flex flex-col justify-end px-5 py-16 md:px-14 md:py-24">
          <p className="font-display text-xs tracking-brand text-moon">ABOUT</p>
          <h1 className="mt-4 font-display text-5xl tracking-tight md:text-6xl">یک فروشگاه، هر دسته</h1>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-muted md:text-base">
            Lunora ویترین یک صنف نیست. پوشاک، کفش، خانه، آشپزخانه، دیجیتال، زیبایی و دسته‌هایی که هنوز خالی‌اند،
            همه این‌جا جا دارند. بعضی کالاها در تهران آماده‌اند و بعضی از مبدأ می‌آیند.
          </p>
        </div>
        <div className="relative min-h-96 lg:min-h-screen">
          <img src={campaign.hero} alt={campaign.heroAlt} className="absolute inset-0 h-full w-full object-cover" />
        </div>
      </section>
      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-3 md:px-8 md:py-24">
        {[
          ["بدون سقف دسته", `${departments.length} دسته الان روی سایت است و بعداً بیشتر می‌شود.`],
          ["زمان روشن", "موجود تهران دو تا چهار روز. ارسال از مبدأ ده تا هجده روز کاری."],
          ["خرید ساده", "سبد، واتساپ، کارت‌به‌کارت یا پرداخت در محل برای تهران و کرج."],
        ].map(([title, body]) => (
          <article key={title} className="border-t border-line pt-5">
            <h2 className="text-base">{title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">{body}</p>
          </article>
        ))}
      </section>
      <section className="bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-16 md:flex-row md:items-end md:justify-between md:px-8">
          <div>
            <h2 className="font-display text-3xl tracking-tight">تهران</h2>
            <p className="mt-3 text-sm text-muted">
              {ATELIER.address}
              <br />
              {ATELIER.hours}
            </p>
          </div>
          <Link to="/contact" className={btnInk}>
            تماس
          </Link>
          <Link to="/shop" search={SHOP_ALL} className="text-sm underline underline-offset-4">
            فروشگاه
          </Link>
        </div>
      </section>
    </>
  );
}
