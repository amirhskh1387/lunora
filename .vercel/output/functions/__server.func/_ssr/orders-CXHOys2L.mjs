import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { C as SHOP_ALL, o as useShop, p as toman, u as formatWhen } from "./router-BJgbnCCt.mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
// node_modules/.nitro/vite/services/ssr/assets/orders-CXHOys2L.js
var import_jsx_runtime = require_jsx_runtime();
var payLabel = {
	cod: "پرداخت در محل",
	card: "کارت به کارت",
	gateway: "درگاه بانکی"
};
var shipLabel = {
	post: "پست پیشتاز",
	courier: "پیک"
};
function OrdersPage() {
	const orders = useShop((state) => state.orders);
	const hydrated = useShop((state) => state.hydrated);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-3xl px-5 py-14 md:px-8 md:py-20",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-5xl",
				children: "سفارش‌ها"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-sm text-muted",
				children: "فقط روی همین دستگاه می‌مانند."
			}),
			!hydrated ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "min-h-40" }) : null,
			hydrated && orders.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "py-16",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted",
					children: "هنوز سفارشی ثبت نشده."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/shop",
					search: SHOP_ALL,
					className: "mt-6 inline-block text-sm underline underline-offset-4",
					children: "مجموعهٔ فصل"
				})]
			}) : null,
			hydrated ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-10 flex flex-col gap-6",
				children: orders.map((order) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "border border-line p-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-baseline justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-3xl",
								children: order.id
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted",
								children: formatWhen(order.createdAt)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-4 text-sm",
							children: order.lines.map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
								line.name,
								line.size ? ` · ${line.size}` : "",
								" × ",
								line.qty
							] }, `${order.id}-${line.slug}-${line.size ?? ""}`))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-4 text-sm text-muted",
							children: [
								shipLabel[order.shipping],
								" · ",
								payLabel[order.payment]
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm tabular-nums",
							children: toman(order.total)
						})
					]
				}, order.id))
			}) : null
		]
	});
}
export { OrdersPage as component };
