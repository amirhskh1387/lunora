import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { C as SHOP_ALL, _ as getProduct, o as useShop } from "./router-BJgbnCCt.mjs";
import { t as ProductCard } from "./product-card-4owPoCE7.mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
// node_modules/.nitro/vite/services/ssr/assets/wishlist-BxoIUPtK.js
var import_jsx_runtime = require_jsx_runtime();
function WishlistPage() {
	const slugs = useShop((state) => state.wishlist);
	const hydrated = useShop((state) => state.hydrated);
	const items = slugs.map((slug) => getProduct(slug)).filter((item) => item !== void 0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-7xl px-5 py-14 md:px-8 md:py-20",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-5xl",
				children: "علاقه‌مندی"
			}),
			!hydrated ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "min-h-40" }) : null,
			hydrated && items.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "py-20",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "max-w-md text-sm text-muted",
					children: "هنوز چیزی کنار نگذاشته‌اید. قلب روی هر قطعه، همین‌جا نگه‌اش می‌دارد."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/shop",
					search: SHOP_ALL,
					className: "mt-8 inline-block text-sm underline underline-offset-4",
					children: "دیدن مجموعه"
				})]
			}) : null,
			hydrated && items.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-12 grid grid-cols-2 gap-x-4 gap-y-14 md:grid-cols-3 md:gap-x-6",
				children: items.map((product) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductCard, { product }, product.slug))
			}) : null
		]
	});
}
export { WishlistPage as component };
