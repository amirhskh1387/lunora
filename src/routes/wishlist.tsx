import { createFileRoute, Link } from "@tanstack/react-router";
import { SHOP_ALL } from "@/data/atelier";
import { getProduct } from "@/data/catalog";
import { useShop } from "@/lib/store";
import { ProductCard } from "@/components/product-card";

export const Route = createFileRoute("/wishlist")({
  head: () => ({ meta: [{ title: "علاقه‌مندی — Lunora" }] }),
  component: WishlistPage,
});

function WishlistPage() {
  const slugs = useShop((state) => state.wishlist);
  const hydrated = useShop((state) => state.hydrated);
  const items = slugs.map((slug) => getProduct(slug)).filter((item) => item !== undefined);

  return (
    <div className="mx-auto max-w-7xl px-5 py-14 md:px-8 md:py-20">
      <h1 className="font-display text-5xl">علاقه‌مندی</h1>
      {!hydrated ? <div className="min-h-40" /> : null}
      {hydrated && items.length === 0 ? (
        <div className="py-20">
          <p className="max-w-md text-sm text-muted">هنوز چیزی کنار نگذاشته‌اید. قلب روی هر قطعه، همین‌جا نگه‌اش می‌دارد.</p>
          <Link to="/shop" search={SHOP_ALL} className="mt-8 inline-block text-sm underline underline-offset-4">
            دیدن مجموعه
          </Link>
        </div>
      ) : null}
      {hydrated && items.length > 0 ? (
        <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-14 md:grid-cols-3 md:gap-x-6">
          {items.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      ) : null}
    </div>
  );
}
