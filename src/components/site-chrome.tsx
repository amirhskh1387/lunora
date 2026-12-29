import { Link, useRouterState } from "@tanstack/react-router";
import * as Dialog from "@radix-ui/react-dialog";
import { Heart, Menu, Search, ShoppingBag, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Toaster } from "sonner";
import { ATELIER, SHOP_ALL, whatsappLink } from "@/data/atelier";
import { departments, products } from "@/data/catalog";
import { toman } from "@/lib/format";
import { iconBtn } from "@/lib/ui";
import { cartCount, cartSubtotal, useShop } from "@/lib/store";
import { CartLines } from "@/components/cart-lines";

const nav = [
  { to: "/shop", label: "فروشگاه", search: SHOP_ALL },
  { to: "/atelier", label: "درباره" },
  { to: "/journal", label: "ژورنال" },
  { to: "/contact", label: "تماس" },
] as const;

export function SiteChrome({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const cart = useShop((state) => state.cart);
  const wishlist = useShop((state) => state.wishlist);
  const hydrated = useShop((state) => state.hydrated);
  const cartOpen = useShop((state) => state.cartOpen);
  const searchOpen = useShop((state) => state.searchOpen);
  const menuOpen = useShop((state) => state.menuOpen);
  const setCartOpen = useShop((state) => state.setCartOpen);
  const setSearchOpen = useShop((state) => state.setSearchOpen);
  const setMenuOpen = useShop((state) => state.setMenuOpen);
  const closeOverlays = useShop((state) => state.closeOverlays);

  useEffect(() => {
    let alive = true;
    void useShop.persist.rehydrate().finally(() => {
      if (alive) useShop.setState({ hydrated: true });
    });
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    closeOverlays();
  }, [pathname, closeOverlays]);

  const count = hydrated ? cartCount(cart) : 0;
  const wishes = hydrated ? wishlist.length : 0;
  const subtotal = cartSubtotal(cart);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-ink focus:px-4 focus:py-3 focus:text-paper"
      >
        رفتن به محتوا
      </a>
      <div className="sticky top-0 z-40">
        <p className="bg-ink px-4 py-2 text-center text-xs text-paper">
          ارسال رایگان بالای ۶,۰۰۰,۰۰۰ تومان · پرداخت در محل، تهران و کرج
        </p>
        <header className="border-b border-line bg-paper/90 backdrop-blur-md">
          <div className="mx-auto grid h-14 max-w-7xl grid-cols-[1fr_auto_1fr] items-center px-3 md:px-8">
            <div className="flex items-center gap-6">
              <button type="button" className={`${iconBtn} md:hidden`} aria-label="منو" onClick={() => setMenuOpen(true)}>
                <Menu className="size-5" strokeWidth={1.5} />
              </button>
              <nav className="hidden items-center gap-6 text-sm md:flex">
                {nav.slice(0, 3).map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    search={"search" in item ? item.search : undefined}
                    className={pathname === item.to ? "text-moon" : "text-ink hover:text-moon"}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </div>
            <Link to="/" className="font-display text-xl tracking-brand">
              LUNORA
            </Link>
            <div className="flex items-center justify-end">
              <button type="button" className={iconBtn} aria-label="جستجو" onClick={() => setSearchOpen(true)}>
                <Search className="size-5" strokeWidth={1.5} />
              </button>
              <Link to="/wishlist" className={`relative ${iconBtn}`} aria-label="علاقه‌مندی‌ها">
                <Heart className="size-5" strokeWidth={1.5} fill={wishes > 0 ? "currentColor" : "none"} />
                {wishes > 0 ? (
                  <span className="absolute top-1 end-1 text-xs tabular-nums text-moon">{wishes}</span>
                ) : null}
              </Link>
              <button type="button" className={`relative ${iconBtn}`} aria-label="سبد" onClick={() => setCartOpen(true)}>
                <ShoppingBag className="size-5" strokeWidth={1.5} />
                {count > 0 ? (
                  <span className="absolute top-1 end-1 text-xs tabular-nums text-moon">{count}</span>
                ) : null}
              </button>
            </div>
          </div>
          <div className="no-scrollbar flex gap-5 overflow-x-auto border-t border-line px-4 py-2 md:px-8">
            {departments.map((department) => (
              <Link
                key={department.id}
                to="/shop"
                search={{ cat: department.id, sort: "fresh", q: "" }}
                className="shrink-0 text-xs text-muted hover:text-ink"
              >
                {department.label}
              </Link>
            ))}
          </div>
        </header>
      </div>

      <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} />
      <MenuDialog open={menuOpen} onOpenChange={setMenuOpen} />

      <Dialog.Root open={cartOpen} onOpenChange={setCartOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-ink/40" />
          <Dialog.Content className="fixed inset-y-0 left-0 z-50 flex w-full max-w-md flex-col bg-paper px-5 py-5 outline-none sm:px-7">
            <div className="flex items-center justify-between">
              <Dialog.Title className="font-display text-3xl">سبد</Dialog.Title>
              <Dialog.Close className={iconBtn} aria-label="بستن">
                <X className="size-5" strokeWidth={1.5} />
              </Dialog.Close>
            </div>
            <Dialog.Description className="sr-only">قطعات انتخاب‌شده برای خرید</Dialog.Description>
            <div className="mt-4 flex-1 overflow-y-auto">
              <CartLines />
            </div>
            {hydrated && cart.length > 0 ? (
              <div className="border-t border-line pt-5">
                <div className="flex items-baseline justify-between text-sm">
                  <span className="text-muted">جمع قطعات</span>
                  <span className="tabular-nums">{toman(subtotal)}</span>
                </div>
                <p className="mt-2 text-xs text-muted">هزینهٔ ارسال در تسویه حساب مشخص می‌شود.</p>
                <Link to="/checkout" className="mt-5 flex h-12 items-center justify-center bg-ink text-sm text-paper hover:bg-brass-deep">
                  تسویه حساب
                </Link>
                <Link to="/cart" className="mt-3 flex h-12 items-center justify-center text-sm underline underline-offset-4">
                  مشاهدهٔ سبد
                </Link>
              </div>
            ) : null}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>

      <main id="main">{children}</main>
      <SiteFooter />
      <Toaster position="top-center" offset={88} />
    </>
  );
}

function SearchDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const results = useMemo(() => {
    const q = query.trim();
    if (!q) return products.slice(0, 4);
    const needle = q.toLowerCase();
    return products.filter(
      (item) =>
        item.name.includes(q) ||
        item.nameEn.toLowerCase().includes(needle) ||
        item.blurb.includes(q) ||
        item.origin.includes(q),
    );
  }, [query]);

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-ink/40" />
        <Dialog.Content
          className="fixed inset-x-0 top-0 z-50 bg-paper px-5 pt-6 pb-8 outline-none md:px-10"
          onOpenAutoFocus={(event) => {
            event.preventDefault();
            inputRef.current?.focus();
          }}
        >
          <div className="mx-auto max-w-3xl">
            <div className="flex items-center justify-between">
              <Dialog.Title className="text-xs tracking-brand text-muted">جستجو در مجموعه</Dialog.Title>
              <Dialog.Close className={iconBtn} aria-label="بستن">
                <X className="size-5" strokeWidth={1.5} />
              </Dialog.Close>
            </div>
            <Dialog.Description className="sr-only">جستجوی نام قطعه در مجموعهٔ فصل</Dialog.Description>
            <input
              ref={inputRef}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="نام قطعه، جنس یا شهر"
              className="mt-4 h-16 w-full border-b border-ink bg-transparent font-display text-3xl outline-none placeholder:text-muted"
            />
            <ul className="mt-6 divide-y divide-line">
              {results.length === 0 ? (
                <li className="py-8 text-sm text-muted">در این فصل چنین قطعه‌ای نداریم.</li>
              ) : (
                results.map((item) => (
                  <li key={item.slug}>
                    <Link
                      to="/product/$slug"
                      params={{ slug: item.slug }}
                      className="flex items-center gap-4 py-4"
                    >
                      <img src={item.image} alt="" className="h-20 w-16 object-cover" />
                      <span className="flex-1">
                        <span className="block font-display text-2xl">{item.name}</span>
                        <span className="text-xs text-muted">{item.origin}</span>
                      </span>
                      <span className="text-sm tabular-nums">{toman(item.price)}</span>
                    </Link>
                  </li>
                ))
              )}
            </ul>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function MenuDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-ink/40" />
        <Dialog.Content className="fixed inset-0 z-50 flex flex-col bg-paper px-6 py-5 outline-none">
          <div className="flex items-center justify-between">
            <Dialog.Title className="font-display text-xl tracking-brand">LUNORA</Dialog.Title>
            <Dialog.Close className={iconBtn} aria-label="بستن">
              <X className="size-5" strokeWidth={1.5} />
            </Dialog.Close>
          </div>
          <Dialog.Description className="sr-only">مسیرهای سایت آتلیه</Dialog.Description>
          <nav className="mt-10 grid grid-cols-2 gap-x-6 gap-y-3 overflow-y-auto text-sm">
            {departments.map((department) => (
              <Link key={department.id} to="/shop" search={{ cat: department.id, sort: "fresh", q: "" }}>
                {department.label}
              </Link>
            ))}
          </nav>
          <div className="mt-8 flex flex-col gap-2 border-t border-line pt-6 text-sm">
            <Link to="/atelier">درباره</Link>
            <Link to="/journal">ژورنال</Link>
            <Link to="/contact">تماس</Link>
            <Link to="/wishlist">علاقه‌مندی</Link>
            <Link to="/orders">سفارش‌ها</Link>
          </div>
          <p className="mt-auto pt-8 font-display text-xs tracking-brand text-muted">LUNORA</p>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function SiteFooter() {
  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-12 md:px-8">
        <div className="md:col-span-5">
          <p className="font-display text-4xl tracking-brand">LUNORA</p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-paper/75">
            فروشگاه بدون سقف دسته. از پوشاک تا خانه و دیجیتال، با ارسال به سراسر ایران.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-8 text-sm md:col-span-7 md:grid-cols-3">
          <div className="flex flex-col gap-3">
            <p className="text-xs tracking-brand text-paper/50">فروشگاه</p>
            <Link to="/shop" search={SHOP_ALL} className="hover:text-white">
              همهٔ کالاها
            </Link>
            <Link to="/wishlist" className="hover:text-brass">
              علاقه‌مندی
            </Link>
            <Link to="/orders" className="hover:text-brass">
              سفارش‌ها
            </Link>
          </div>
          <div className="flex flex-col gap-3">
            <p className="text-xs tracking-brand text-paper/50">Lunora</p>
            <Link to="/atelier" className="hover:text-white">
              درباره
            </Link>
            <Link to="/journal" className="hover:text-brass">
              ژورنال
            </Link>
            <Link to="/contact" className="hover:text-white">
              تماس
            </Link>
          </div>
          <div className="col-span-2 flex flex-col gap-3 md:col-span-1">
            <p className="text-xs tracking-brand text-paper/50">ارتباط</p>
            <a className="hover:text-white" href={whatsappLink("سلام Lunora،")} target="_blank" rel="noreferrer">
              واتساپ
            </a>
            <a className="hover:text-brass" href={`mailto:${ATELIER.email}`}>
              {ATELIER.email}
            </a>
            <p className="text-paper/75">{ATELIER.phoneDisplay}</p>
          </div>
        </div>
      </div>
      <div className="border-t border-paper/15 px-5 py-5 text-xs text-paper/55 md:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <p>Lunora · تهران · زمان هر کالا، قبل از خرید نوشته شده است.</p>
          <p className="font-display tracking-brand">LUNORA</p>
        </div>
      </div>
    </footer>
  );
}
