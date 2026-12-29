import { b as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { C as SHOP_ALL, g as departments, h as categoryLabel, r as Route$2, y as products } from "./router-BJgbnCCt.mjs";
import { n as cn, t as ProductCard } from "./product-card-4owPoCE7.mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
// node_modules/.nitro/vite/services/ssr/assets/shop-CNWV55_U.js
var import_jsx_runtime = require_jsx_runtime();
function ShopPage() {
	const search = Route$2.useSearch();
	const navigate = useNavigate();
	const q = search.q.trim();
	let list = products.filter((item) => search.cat === "all" || item.category === search.cat);
	if (q) {
		const needle = q.toLowerCase();
		list = list.filter((item) => item.name.includes(q) || item.nameEn.toLowerCase().includes(needle) || item.blurb.includes(q) || item.origin.includes(q));
	}
	if (search.sort === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
	if (search.sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
	const chips = [{
		id: "all",
		label: "همه"
	}, ...departments.map((category) => ({
		id: category.id,
		label: category.label
	}))];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-7xl px-5 py-12 md:px-8 md:py-16",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-display text-xs tracking-brand text-muted",
				children: "LUNORA"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 flex flex-wrap items-end justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display text-5xl tracking-tight",
					children: search.cat === "all" ? "فروشگاه" : categoryLabel[search.cat]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-muted",
					children: [list.length, " کالا"]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8 flex flex-col gap-4 md:flex-row md:items-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "no-scrollbar flex min-w-0 gap-2 overflow-x-auto md:flex-1",
					children: chips.map((chip) => {
						const active = search.cat === chip.id;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => void navigate({
								to: "/shop",
								search: {
									...search,
									cat: chip.id
								}
							}),
							className: cn("h-11 shrink-0 px-4 text-sm", active ? "bg-ink text-paper" : "border border-line bg-white text-ink hover:border-ink"),
							children: chip.label
						}, chip.id);
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "flex h-11 shrink-0 items-center text-sm text-muted",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "sr-only",
						children: "مرتب‌سازی"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						value: search.sort,
						onChange: (event) => void navigate({
							to: "/shop",
							search: {
								...search,
								sort: event.target.value
							}
						}),
						className: "h-11 max-w-full bg-transparent text-ink outline-none",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "fresh",
								children: "تازه‌ها"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "price-asc",
								children: "قیمت، کم به زیاد"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "price-desc",
								children: "قیمت، زیاد به کم"
							})
						]
					})]
				})]
			}),
			q ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-6 text-sm text-muted",
				children: [
					"نتیجه برای «",
					q,
					"».",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "underline underline-offset-4",
						onClick: () => void navigate({
							to: "/shop",
							search: SHOP_ALL
						}),
						children: "پاک کردن"
					})
				]
			}) : null,
			list.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "py-24 text-center text-sm text-muted",
				children: search.cat === "all" ? "چیزی با این نام نیست." : "این دسته باز است. موجودی به‌زودی می‌آید."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-12 grid grid-cols-2 gap-x-4 gap-y-14 md:grid-cols-3 md:gap-x-6",
				children: list.map((product) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductCard, { product }, product.slug))
			})
		]
	});
}
export { ShopPage as component };
