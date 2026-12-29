import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { SHOP_ALL, whatsappLink } from "@/data/atelier";
import { categoryLabel, getProduct, leadLabel, relatedTo } from "@/data/catalog";
import { toman } from "@/lib/format";
import { btnInk, btnLine } from "@/lib/ui";
import { cn } from "@/lib/cn";
import { useShop } from "@/lib/store";
import { ProductCard } from "@/components/product-card";

export const Route = createFileRoute("/product/$slug")({
  head: ({ params }) => {
    const product = getProduct(params.slug);
    return {
      meta: [
        { title: product ? `${product.name} — Lunora` : "Lunora" },
        { name: "description", content: product?.blurb ?? "قطعهٔ Lunora" },
      ],
    };
  },
  component: ProductPage,
});

function ProductPage() {
  const { slug } = Route.useParams();
  const product = getProduct(slug);
  const add = useShop((state) => state.add);
  const [size, setSize] = useState<string | undefined>(undefined);
  const [sizeError, setSizeError] = useState(false);

  if (!product) {
    return (
      <div className="mx-auto flex min-h-screen max-w-xl flex-col items-center justify-center px-6 text-center">
        <h1 className="font-display text-4xl">این قطعه در مجموعه نیست</h1>
        <Link to="/shop" search={SHOP_ALL} className="mt-8 text-sm underline underline-offset-4">
          بازگشت به مجموعه
        </Link>
      </div>
    );
  }

  const related = relatedTo(product.slug);
  const installment = Math.round(product.price / 4);
  const question = whatsappLink(`سلام Lunora، دربارهٔ «${product.name}» سؤال دارم.`);

  return (
    <>
      <article className="grid lg:grid-cols-12">
        <div className="bg-sand lg:col-span-7">
          <img src={product.image} alt={product.alt} className="aspect-portrait w-full object-cover" />
        </div>
        <div className="px-5 py-10 lg:col-span-5 lg:px-12 lg:py-16">
          <p className="text-xs text-muted">
            <Link to="/" className="hover:text-ink">
              خانه
            </Link>
            <span className="px-2">/</span>
            <Link to="/shop" search={SHOP_ALL} className="hover:text-ink">
              {categoryLabel[product.category]}
            </Link>
          </p>
          <p className="mt-8 text-xs tracking-widest text-muted">{product.nameEn}</p>
          <h1 className="mt-2 font-display text-5xl">{product.name}</h1>
          <p className="mt-5 text-sm leading-relaxed text-muted">{product.blurb}</p>
          <p className="mt-8 font-display text-3xl tabular-nums">{toman(product.price)}</p>
          <p className="mt-2 text-xs text-muted">یا {toman(installment)} در هر قسط، چهار قسط هماهنگ با آتلیه</p>

          <dl className="mt-8 grid grid-cols-2 gap-4 border-y border-line py-5 text-sm">
            <div>
              <dt className="text-xs text-muted">مبدأ</dt>
              <dd className="mt-1">{product.origin}</dd>
            </div>
            <div>
              <dt className="text-xs text-muted">{leadLabel(product.lead)}</dt>
              <dd className="mt-1">{product.leadTime}</dd>
            </div>
          </dl>

          {product.sizes ? (
            <div className="mt-8">
              <div className="flex items-baseline justify-between">
                <p className="text-sm">سایز</p>
                {product.sizeNote ? <p className="text-xs text-muted">{product.sizeNote}</p> : null}
              </div>
              <div className="mt-3 flex gap-2">
                {product.sizes.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => {
                      setSize(option);
                      setSizeError(false);
                    }}
                    className={cn(
                      "h-11 min-w-11 px-4 text-sm",
                      size === option ? "bg-ink text-paper" : "border border-line hover:border-ink",
                    )}
                  >
                    {option}
                  </button>
                ))}
              </div>
              {sizeError ? <p className="mt-2 text-xs">سایز را انتخاب کنید.</p> : null}
            </div>
          ) : null}

          <div className="mt-8 flex flex-col gap-3">
            <button
              type="button"
              className={btnInk}
              onClick={() => {
                if (product.sizes?.length && !size) {
                  setSizeError(true);
                  return;
                }
                const result = add(product.slug, size);
                if (!result.ok) toast(result.reason);
              }}
            >
              افزودن به سبد
            </button>
            <a href={question} target="_blank" rel="noreferrer" className={btnLine}>
              پرسش در واتساپ
            </a>
          </div>
          <p className="mt-4 text-xs text-muted">{product.stock} عدد در این سری</p>

          <p className="mt-10 text-sm leading-relaxed">{product.story}</p>

          <div className="mt-8 border-t border-line">
            <details className="group border-b border-line py-4" open>
              <summary className="flex cursor-pointer items-center justify-between text-sm">
                جنس و جزئیات
                <span className="mark-shut text-muted">+</span>
                <span className="mark-open text-muted">–</span>
              </summary>
              <dl className="mt-4 grid gap-3">
                {product.details.map((row) => (
                  <div key={row.label} className="flex justify-between gap-6 text-sm">
                    <dt className="text-muted">{row.label}</dt>
                    <dd className="text-end">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </details>
            <details className="group border-b border-line py-4">
              <summary className="flex cursor-pointer items-center justify-between text-sm">
                ارسال
                <span className="mark-shut text-muted">+</span>
                <span className="mark-open text-muted">–</span>
              </summary>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                {product.lead === "tehran"
                  ? "این قطعه در تهران است و پس از ثبت، دو تا چهار روز کاری به دستتان می‌رسد."
                  : "این قطعه بعد از سفارش از آتلیهٔ مبدأ ارسال می‌شود. آماده‌سازی ده تا هجده روز کاری است و بعد، ارسال داخلی شروع می‌شود."}{" "}
                بالای شش میلیون تومان، ارسال رایگان است.
              </p>
            </details>
            <details className="group border-b border-line py-4">
              <summary className="flex cursor-pointer items-center justify-between text-sm">
                بازگشت
                <span className="mark-shut text-muted">+</span>
                <span className="mark-open text-muted">–</span>
              </summary>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                {product.lead === "tehran"
                  ? "تا هفت روز، اگر استفاده نشده و بسته‌بندی سالم باشد، پس می‌گیریم."
                  : "اگر در مسیر آسیب ببیند تعویض می‌کنیم. بازگشت سلیقه‌ای برای قطعه‌های مبدأ، به‌خاطر مسیر بین‌المللی، ممکن نیست."}
              </p>
            </details>
          </div>
        </div>
      </article>

      <section className="mx-auto max-w-7xl px-5 py-20 md:px-8">
        <h2 className="font-display text-4xl">در کنارش</h2>
        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-3 md:gap-x-6">
          {related.map((item) => (
            <ProductCard key={item.slug} product={item} />
          ))}
        </div>
      </section>
    </>
  );
}
