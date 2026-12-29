import { Link } from "@tanstack/react-router";
import { Heart } from "lucide-react";
import { toast } from "sonner";
import { categoryLabel, leadLabel, type Product } from "@/data/catalog";
import { toman } from "@/lib/format";
import { cn } from "@/lib/cn";
import { useShop } from "@/lib/store";

export function ProductCard({ product }: { product: Product }) {
  const wished = useShop((state) => state.wishlist.includes(product.slug));
  const toggleWish = useShop((state) => state.toggleWish);
  const hydrated = useShop((state) => state.hydrated);

  return (
    <article className="group">
      <div className="relative bg-sand">
        <Link
          to="/product/$slug"
          params={{ slug: product.slug }}
          className="block overflow-hidden"
        >
          <img
            src={product.image}
            alt={product.alt}
            loading="lazy"
            className="aspect-portrait w-full object-cover transition duration-700 group-hover:scale-105"
          />
        </Link>
        <button
          type="button"
          aria-pressed={hydrated ? wished : false}
          aria-label={wished ? `حذف ${product.name} از علاقه‌مندی` : `افزودن ${product.name} به علاقه‌مندی`}
          className="absolute end-3 top-3 inline-flex h-11 w-11 items-center justify-center bg-paper/90 text-ink"
          onClick={() => {
            toggleWish(product.slug);
            toast(wished ? "از علاقه‌مندی برداشته شد" : "به علاقه‌مندی اضافه شد");
          }}
        >
          <Heart className="size-4" strokeWidth={1.5} fill={hydrated && wished ? "currentColor" : "none"} />
        </button>
      </div>
      <Link to="/product/$slug" params={{ slug: product.slug }} className="mt-4 block">
        <p className="text-xs text-muted">{categoryLabel[product.category]}</p>
        <div className="mt-1 flex items-baseline justify-between gap-3">
          <h3 className="text-sm">{product.name}</h3>
          <span className="text-xs text-muted">{product.nameEn}</span>
        </div>
        <p className="mt-1 text-xs text-muted">{leadLabel(product.lead)}</p>
        <p className={cn("mt-3 text-sm tabular-nums")}>{toman(product.price)}</p>
      </Link>
    </article>
  );
}
