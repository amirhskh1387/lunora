import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { d as Clock, n as Truck, o as RotateCcw } from "../_libs/lucide-react.mjs";
import { C as SHOP_ALL, g as departments, m as campaign, y as products } from "./router-BJgbnCCt.mjs";
import { t as ProductCard } from "./product-card-4owPoCE7.mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
// node_modules/.nitro/vite/services/ssr/assets/routes-BUHSRnph.js
var import_jsx_runtime = require_jsx_runtime();
function Home() {
	const fresh = products.slice(0, 8);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "grid lg:grid-cols-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "order-2 flex flex-col justify-end px-5 py-12 md:px-12 lg:order-1 lg:py-16",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-xs tracking-brand text-moon",
						children: "TEHRAN"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-4 font-display text-6xl leading-none tracking-tight md:text-7xl",
						children: "Lunora"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-6 max-w-md text-sm leading-relaxed text-muted md:text-base",
						children: "فروشگاهی برای همهٔ دسته‌ها. پوشاک، خانه، دیجیتال، زیبایی و هر چه بعداً اضافه شود؛ یک سبد، یک ارسال."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-10 flex flex-wrap items-center gap-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/shop",
							search: SHOP_ALL,
							className: "inline-flex h-12 items-center bg-ink px-7 text-sm text-paper hover:bg-ink-soft",
							children: "ورود به فروشگاه"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/atelier",
							className: "text-sm underline underline-offset-4",
							children: "دربارهٔ Lunora"
						})]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "relative order-1 min-h-96 lg:order-2",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: campaign.hero,
					alt: campaign.heroAlt,
					className: "absolute inset-0 h-full w-full object-cover"
				})
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-end justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-3xl tracking-tight md:text-4xl",
					children: "دسته‌ها"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs text-muted",
					children: [departments.length, " دسته، بدون سقف"]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-8 grid grid-cols-2 border-s border-t border-line md:grid-cols-4",
				children: departments.map((department, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/shop",
					search: {
						cat: department.id,
						sort: "fresh",
						q: ""
					},
					className: "group flex min-h-28 flex-col justify-between border-e border-b border-line p-4 transition-colors hover:bg-white",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-display text-xs tabular-nums text-muted",
						children: String(index + 1).padStart(2, "0")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "mt-6 flex items-end justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-sm",
							children: department.label
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs text-muted",
							children: "soon" in department && department.soon ? "به‌زودی" : "موجود"
						})]
					})]
				}, department.id))
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "border-y border-line bg-white",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-10 flex items-end justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-3xl tracking-tight md:text-4xl",
						children: "تازه‌ها"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/shop",
						search: SHOP_ALL,
						className: "text-sm underline underline-offset-4",
						children: "همه"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-4 md:gap-x-6",
					children: fresh.map((product) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductCard, { product }, product.slug))
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto grid max-w-7xl gap-8 px-5 py-16 sm:grid-cols-3 md:px-8 md:py-20",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex gap-3 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Truck, {
						className: "mt-0.5 size-5 shrink-0",
						strokeWidth: 1.5
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "ارسال به سراسر ایران. بالای شش میلیون تومان، رایگان." })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex gap-3 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, {
						className: "mt-0.5 size-5 shrink-0",
						strokeWidth: 1.5
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "موجود تهران ۲ تا ۴ روز. کالاهای مبدأ ۱۰ تا ۱۸ روز." })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex gap-3 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, {
						className: "mt-0.5 size-5 shrink-0",
						strokeWidth: 1.5
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "پرداخت در محل برای تهران و کرج. بازگشت موجود تهران تا ۷ روز." })]
				})
			]
		})
	] });
}
export { Home as component };
