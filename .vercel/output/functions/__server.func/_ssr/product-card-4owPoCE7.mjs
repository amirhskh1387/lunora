import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { u as Heart } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { h as categoryLabel, o as useShop, p as toman, v as leadLabel } from "./router-BJgbnCCt.mjs";
import { t as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
// node_modules/.nitro/vite/services/ssr/assets/product-card-4owPoCE7.js
var import_jsx_runtime = require_jsx_runtime();
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
function ProductCard({ product }) {
	const wished = useShop((state) => state.wishlist.includes(product.slug));
	const toggleWish = useShop((state) => state.toggleWish);
	const hydrated = useShop((state) => state.hydrated);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "group",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative bg-sand",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/product/$slug",
				params: { slug: product.slug },
				className: "block overflow-hidden",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: product.image,
					alt: product.alt,
					loading: "lazy",
					className: "aspect-portrait w-full object-cover transition duration-700 group-hover:scale-105"
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				"aria-pressed": hydrated ? wished : false,
				"aria-label": wished ? `حذف ${product.name} از علاقه‌مندی` : `افزودن ${product.name} به علاقه‌مندی`,
				className: "absolute end-3 top-3 inline-flex h-11 w-11 items-center justify-center bg-paper/90 text-ink",
				onClick: () => {
					toggleWish(product.slug);
					toast(wished ? "از علاقه‌مندی برداشته شد" : "به علاقه‌مندی اضافه شد");
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, {
					className: "size-4",
					strokeWidth: 1.5,
					fill: hydrated && wished ? "currentColor" : "none"
				})
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/product/$slug",
			params: { slug: product.slug },
			className: "mt-4 block",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-muted",
					children: categoryLabel[product.category]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-1 flex items-baseline justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-sm",
						children: product.name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs text-muted",
						children: product.nameEn
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-xs text-muted",
					children: leadLabel(product.lead)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: cn("mt-3 text-sm tabular-nums"),
					children: toman(product.price)
				})
			]
		})]
	});
}
export { cn as n, ProductCard as t };
