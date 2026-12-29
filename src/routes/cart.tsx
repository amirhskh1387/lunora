import { createFileRoute, Link } from "@tanstack/react-router";
import { ATELIER, whatsappLink } from "@/data/atelier";
import { getProduct } from "@/data/catalog";
import { toman } from "@/lib/format";
import { btnInk } from "@/lib/ui";
import { cartSubtotal, useShop } from "@/lib/store";
import { CartLines } from "@/components/cart-lines";

export const Route = createFileRoute("/cart")({
  head: () => ({ meta: [{ title: "سبد — Lunora" }] }),
  component: CartPage,
});

function CartPage() {
  const cart = useShop((state) => state.cart);
  const hydrated = useShop((state) => state.hydrated);
  const subtotal = cartSubtotal(cart);
  const remain = Math.max(0, ATELIER.freeShippingFrom - subtotal);
  const message = [
    "سلام Lunora، می‌خواهم این قطعات را سفارش دهم:",
    ...cart.flatMap((line) => {
      const product = getProduct(line.slug);
      if (!product) return [];
      const size = line.size ? `، سایز ${line.size}` : "";
      return [`${product.name}${size} × ${line.qty}`];
    }),
    `جمع: ${toman(subtotal)}`,
  ].join("\n");

  return (
    <div className="mx-auto grid max-w-6xl gap-12 px-5 py-12 md:px-8 md:py-16 lg:grid-cols-[1.4fr_0.8fr]">
      <div>
        <h1 className="font-display text-5xl">سبد</h1>
        <div className="mt-6">
          <CartLines />
        </div>
      </div>
      <aside className="h-fit border border-line bg-ivory p-6 lg:sticky lg:top-32">
        <h2 className="font-display text-3xl">جمع</h2>
        <div className="mt-6 flex items-baseline justify-between text-sm">
          <span className="text-muted">قطعات</span>
          <span className="tabular-nums">{hydrated ? toman(subtotal) : "—"}</span>
        </div>
        <p className="mt-3 text-xs leading-relaxed text-muted">
          {hydrated && cart.length > 0 && remain === 0
            ? "ارسال این سفارش رایگان است."
            : hydrated && cart.length > 0
              ? `${toman(remain)} تا ارسال رایگان مانده است.`
              : "هزینهٔ ارسال بعد از انتخاب شهر مشخص می‌شود."}
        </p>
        <Link to="/checkout" className={`${btnInk} mt-8 w-full`}>
          تسویه حساب
        </Link>
        {hydrated && cart.length > 0 ? (
          <a
            href={whatsappLink(message)}
            target="_blank"
            rel="noreferrer"
            className="mt-3 flex h-12 items-center justify-center border border-ink text-sm hover:bg-ink hover:text-paper"
          >
            سفارش در واتساپ
          </a>
        ) : null}
      </aside>
    </div>
  );
}
