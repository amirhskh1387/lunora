import { createFileRoute, Link } from "@tanstack/react-router";
import { SHOP_ALL } from "@/data/atelier";
import { formatWhen, toman } from "@/lib/format";
import { useShop } from "@/lib/store";

export const Route = createFileRoute("/orders")({
  head: () => ({ meta: [{ title: "سفارش‌ها — Lunora" }] }),
  component: OrdersPage,
});

const payLabel = {
  cod: "پرداخت در محل",
  card: "کارت به کارت",
  gateway: "درگاه بانکی",
} as const;

const shipLabel = {
  post: "پست پیشتاز",
  courier: "پیک",
} as const;

function OrdersPage() {
  const orders = useShop((state) => state.orders);
  const hydrated = useShop((state) => state.hydrated);

  return (
    <div className="mx-auto max-w-3xl px-5 py-14 md:px-8 md:py-20">
      <h1 className="font-display text-5xl">سفارش‌ها</h1>
      <p className="mt-4 text-sm text-muted">فقط روی همین دستگاه می‌مانند.</p>
      {!hydrated ? <div className="min-h-40" /> : null}
      {hydrated && orders.length === 0 ? (
        <div className="py-16">
          <p className="text-sm text-muted">هنوز سفارشی ثبت نشده.</p>
          <Link to="/shop" search={SHOP_ALL} className="mt-6 inline-block text-sm underline underline-offset-4">
            مجموعهٔ فصل
          </Link>
        </div>
      ) : null}
      {hydrated ? (
        <ul className="mt-10 flex flex-col gap-6">
          {orders.map((order) => (
            <li key={order.id} className="border border-line p-5">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h2 className="font-display text-3xl">{order.id}</h2>
                <p className="text-xs text-muted">{formatWhen(order.createdAt)}</p>
              </div>
              <ul className="mt-4 text-sm">
                {order.lines.map((line) => (
                  <li key={`${order.id}-${line.slug}-${line.size ?? ""}`}>
                    {line.name}
                    {line.size ? ` · ${line.size}` : ""} × {line.qty}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-muted">
                {shipLabel[order.shipping]} · {payLabel[order.payment]}
              </p>
              <p className="mt-2 text-sm tabular-nums">{toman(order.total)}</p>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
