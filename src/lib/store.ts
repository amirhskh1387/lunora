import { create } from "zustand";
import { persist } from "zustand/middleware";
import { getProduct } from "@/data/catalog";

export type CartLine = {
  id: string;
  slug: string;
  qty: number;
  size?: string;
};

export type Customer = {
  name: string;
  phone: string;
  province: string;
  city: string;
  address: string;
  postal: string;
};

export type Order = {
  id: string;
  createdAt: string;
  lines: { slug: string; name: string; qty: number; size?: string; price: number }[];
  customer: Customer;
  shipping: "post" | "courier";
  payment: "cod" | "card" | "gateway";
  note: string;
  subtotal: number;
  shippingFee: number;
  total: number;
};

type Result = { ok: true } | { ok: false; reason: string };

type ShopState = {
  cart: CartLine[];
  wishlist: string[];
  orders: Order[];
  hydrated: boolean;
  cartOpen: boolean;
  searchOpen: boolean;
  menuOpen: boolean;
  setCartOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  setMenuOpen: (open: boolean) => void;
  closeOverlays: () => void;
  add: (slug: string, size?: string) => Result;
  setQty: (id: string, qty: number) => Result;
  remove: (id: string) => void;
  clearCart: () => void;
  toggleWish: (slug: string) => void;
  placeOrder: (order: Order) => void;
};

function lineId(slug: string, size?: string) {
  return size ? `${slug}:${size}` : slug;
}

function qtyOf(cart: CartLine[], slug: string) {
  return cart.filter((line) => line.slug === slug).reduce((sum, line) => sum + line.qty, 0);
}

export const useShop = create<ShopState>()(
  persist(
    (set, get) => ({
      cart: [],
      wishlist: [],
      orders: [],
      hydrated: false,
      cartOpen: false,
      searchOpen: false,
      menuOpen: false,
      setCartOpen: (cartOpen) => set({ cartOpen, searchOpen: false, menuOpen: false }),
      setSearchOpen: (searchOpen) => set({ searchOpen, cartOpen: false, menuOpen: false }),
      setMenuOpen: (menuOpen) => set({ menuOpen, cartOpen: false, searchOpen: false }),
      closeOverlays: () => set({ cartOpen: false, searchOpen: false, menuOpen: false }),
      add: (slug, size) => {
        const product = getProduct(slug);
        if (!product) return { ok: false, reason: "این قطعه در مجموعه نیست" };
        if (product.sizes?.length && !size) return { ok: false, reason: "سایز را انتخاب کنید" };
        if (qtyOf(get().cart, slug) >= product.stock) {
          return { ok: false, reason: "از این سری بیشتر موجود نیست" };
        }
        const id = lineId(slug, size);
        set((state) => {
          const existing = state.cart.find((line) => line.id === id);
          const cart = existing
            ? state.cart.map((line) => (line.id === id ? { ...line, qty: line.qty + 1 } : line))
            : [...state.cart, { id, slug, qty: 1, size }];
          return { cart, cartOpen: true, searchOpen: false, menuOpen: false };
        });
        return { ok: true };
      },
      setQty: (id, qty) => {
        const line = get().cart.find((item) => item.id === id);
        if (!line) return { ok: false, reason: "در سبد نیست" };
        const product = getProduct(line.slug);
        if (!product) return { ok: false, reason: "این قطعه در مجموعه نیست" };
        if (qty < 1) {
          set((state) => ({ cart: state.cart.filter((item) => item.id !== id) }));
          return { ok: true };
        }
        const others = qtyOf(
          get().cart.filter((item) => item.id !== id),
          line.slug,
        );
        if (others + qty > product.stock) {
          return { ok: false, reason: "از این سری بیشتر موجود نیست" };
        }
        set((state) => ({
          cart: state.cart.map((item) => (item.id === id ? { ...item, qty } : item)),
        }));
        return { ok: true };
      },
      remove: (id) => set((state) => ({ cart: state.cart.filter((line) => line.id !== id) })),
      clearCart: () => set({ cart: [] }),
      toggleWish: (slug) =>
        set((state) => ({
          wishlist: state.wishlist.includes(slug)
            ? state.wishlist.filter((item) => item !== slug)
            : [...state.wishlist, slug],
        })),
      placeOrder: (order) =>
        set((state) => ({
          orders: [order, ...state.orders],
          cart: [],
          cartOpen: false,
        })),
    }),
    {
      name: "lunora-shop",
      skipHydration: true,
      partialize: (state) => ({
        cart: state.cart,
        wishlist: state.wishlist,
        orders: state.orders,
      }),
    },
  ),
);

export function cartCount(cart: CartLine[]) {
  return cart.reduce((sum, line) => sum + line.qty, 0);
}

export function cartSubtotal(cart: CartLine[]) {
  return cart.reduce((sum, line) => {
    const product = getProduct(line.slug);
    return sum + (product ? product.price * line.qty : 0);
  }, 0);
}
