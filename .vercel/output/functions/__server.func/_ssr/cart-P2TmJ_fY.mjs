import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { E as whatsappLink, _ as getProduct, a as cartSubtotal, i as CartLines, o as useShop, p as toman, s as btnInk, x as ATELIER } from "./router-BJgbnCCt.mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
// node_modules/.nitro/vite/services/ssr/assets/cart-P2TmJ_fY.js
var import_jsx_runtime = require_jsx_runtime();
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
		`جمع: ${toman(subtotal)}`
	].join("\n");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto grid max-w-6xl gap-12 px-5 py-12 md:px-8 md:py-16 lg:grid-cols-[1.4fr_0.8fr]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "font-display text-5xl",
			children: "سبد"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-6",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartLines, {})
		})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
			className: "h-fit border border-line bg-ivory p-6 lg:sticky lg:top-32",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-3xl",
					children: "جمع"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex items-baseline justify-between text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-muted",
						children: "قطعات"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "tabular-nums",
						children: hydrated ? toman(subtotal) : "—"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-xs leading-relaxed text-muted",
					children: hydrated && cart.length > 0 && remain === 0 ? "ارسال این سفارش رایگان است." : hydrated && cart.length > 0 ? `${toman(remain)} تا ارسال رایگان مانده است.` : "هزینهٔ ارسال بعد از انتخاب شهر مشخص می‌شود."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/checkout",
					className: `${btnInk} mt-8 w-full`,
					children: "تسویه حساب"
				}),
				hydrated && cart.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: whatsappLink(message),
					target: "_blank",
					rel: "noreferrer",
					className: "mt-3 flex h-12 items-center justify-center border border-ink text-sm hover:bg-ink hover:text-paper",
					children: "سفارش در واتساپ"
				}) : null
			]
		})]
	});
}
export { CartPage as component };
