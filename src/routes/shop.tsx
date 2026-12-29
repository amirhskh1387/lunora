import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { departments, categoryLabel, products } from "@/data/catalog";
import { SHOP_ALL, type ShopCat, type ShopSearch, type ShopSort } from "@/data/atelier";
import { ProductCard } from "@/components/product-card";
import { cn } from "@/lib/cn";

const cats: ShopCat[] = ["all", ...departments.map((item) => item.id)];
const sorts: ShopSort[] = ["fresh", "price-asc", "price-desc"];

export const Route = createFileRoute("/shop")({
  validateSearch: (search: Record<string, unknown>): ShopSearch => {
    const cat = cats.includes(search.cat as ShopCat) ? (search.cat as ShopCat) : "all";
    const sort = sorts.includes(search.sort as ShopSort) ? (search.sort as ShopSort) : "fresh";
    const q = typeof search.q === "string" ? search.q : "";
    return { cat, sort, q };
  },
  head: () => ({
    meta: [{ title: "فروشگاه — Lunora" }, { name: "description", content: "همهٔ دسته‌های Lunora." }],
  }),
  component: ShopPage,
});

function ShopPage() {
  const search = Route.useSearch();
  const navigate = useNavigate();
  const q = search.q.trim();

  let list = products.filter((item) => search.cat === "all" || item.category === search.cat);
  if (q) {
    const needle = q.toLowerCase();
    list = list.filter(
      (item) =>
        item.name.includes(q) ||
        item.nameEn.toLowerCase().includes(needle) ||
        item.blurb.includes(q) ||
        item.origin.includes(q),
    );
  }
  if (search.sort === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
  if (search.sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);

  const chips: { id: ShopCat; label: string }[] = [
    { id: "all", label: "همه" },
    ...departments.map((category) => ({ id: category.id, label: category.label })),
  ];

  return (
    <div className="mx-auto max-w-7xl px-5 py-12 md:px-8 md:py-16">
      <p className="font-display text-xs tracking-brand text-muted">LUNORA</p>
      <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
        <h1 className="font-display text-5xl tracking-tight">
          {search.cat === "all" ? "فروشگاه" : categoryLabel[search.cat]}
        </h1>
        <p className="text-sm text-muted">{list.length} کالا</p>
      </div>

      <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center">
        <div className="no-scrollbar flex min-w-0 gap-2 overflow-x-auto md:flex-1">
          {chips.map((chip) => {
            const active = search.cat === chip.id;
            return (
              <button
                key={chip.id}
                type="button"
                onClick={() =>
                  void navigate({ to: "/shop", search: { ...search, cat: chip.id } })
                }
                className={cn(
                  "h-11 shrink-0 px-4 text-sm",
                  active ? "bg-ink text-paper" : "border border-line bg-white text-ink hover:border-ink",
                )}
              >
                {chip.label}
              </button>
            );
          })}
        </div>
        <label className="flex h-11 shrink-0 items-center text-sm text-muted">
          <span className="sr-only">مرتب‌سازی</span>
          <select
            value={search.sort}
            onChange={(event) =>
              void navigate({
                to: "/shop",
                search: { ...search, sort: event.target.value as ShopSort },
              })
            }
            className="h-11 max-w-full bg-transparent text-ink outline-none"
          >
            <option value="fresh">تازه‌ها</option>
            <option value="price-asc">قیمت، کم به زیاد</option>
            <option value="price-desc">قیمت، زیاد به کم</option>
          </select>
        </label>
      </div>

      {q ? (
        <p className="mt-6 text-sm text-muted">
          نتیجه برای «{q}».{" "}
          <button type="button" className="underline underline-offset-4" onClick={() => void navigate({ to: "/shop", search: SHOP_ALL })}>
            پاک کردن
          </button>
        </p>
      ) : null}

      {list.length === 0 ? (
        <p className="py-24 text-center text-sm text-muted">
          {search.cat === "all" ? "چیزی با این نام نیست." : "این دسته باز است. موجودی به‌زودی می‌آید."}
        </p>
      ) : (
        <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-14 md:grid-cols-3 md:gap-x-6">
          {list.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
