import { Link } from "@tanstack/react-router";
import { Minus, Plus } from "lucide-react";
import { toast } from "sonner";
import { getProduct } from "@/data/catalog";
import { toman } from "@/lib/format";
import { useShop } from "@/lib/store";

export function CartLines() {
  const cart = useShop((state) => state.cart);
  const hydrated = useShop((state) => state.hydrated);
  const setQty = useShop((state) => state.setQty);
  const remove = useShop((state) => state.remove);

  if (!hydrated) return <div className="min-h-40 flex-1" />;

  if (cart.length === 0) {
    return (
      <div className="flex flex-1 flex-col items-start justify-center py-16">
        <p className="font-display text-3xl">سبد خالی است</p>
        <p className="mt-3 max-w-xs text-sm text-muted">هنوز کالایی این‌جا نیست.</p>
        <Link to="/shop" search={{ cat: "all", sort: "fresh", q: "" }} className="mt-8 text-sm underline underline-offset-4">
          ورود به مجموعه
        </Link>
      </div>
    );
  }

  return (
    <ul className="flex flex-col">
      {cart.map((line) => {
        const product = getProduct(line.slug);
        if (!product) return null;
        return (
          <li key={line.id} className="grid grid-cols-[5.5rem_1fr] gap-4 border-b border-line py-5">
            <Link to="/product/$slug" params={{ slug: product.slug }} className="bg-sand">
              <img src={product.image} alt="" className="aspect-portrait w-full object-cover" />
            </Link>
            <div className="flex min-w-0 flex-col">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <Link to="/product/$slug" params={{ slug: product.slug }} className="font-display text-xl">
                    {product.name}
                  </Link>
                  {line.size ? <p className="text-xs text-muted">سایز {line.size}</p> : null}
                </div>
                <button
                  type="button"
                  className="text-xs text-muted underline underline-offset-4 hover:text-ink"
                  onClick={() => remove(line.id)}
                >
                  حذف
                </button>
              </div>
              <div className="mt-auto flex items-center justify-between pt-4">
                <div className="flex items-center border border-line">
                  <button
                    type="button"
                    aria-label="کم کردن"
                    className="inline-flex h-11 w-11 items-center justify-center"
                    onClick={() => {
                      const result = setQty(line.id, line.qty - 1);
                      if (!result.ok) toast(result.reason);
                    }}
                  >
                    <Minus className="size-3.5" strokeWidth={1.5} />
                  </button>
                  <span className="w-6 text-center text-sm tabular-nums">{line.qty}</span>
                  <button
                    type="button"
                    aria-label="زیاد کردن"
                    className="inline-flex h-11 w-11 items-center justify-center"
                    onClick={() => {
                      const result = setQty(line.id, line.qty + 1);
                      if (!result.ok) toast(result.reason);
                    }}
                  >
                    <Plus className="size-3.5" strokeWidth={1.5} />
                  </button>
                </div>
                <p className="text-sm tabular-nums">{toman(product.price * line.qty)}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
