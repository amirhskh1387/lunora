import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { C as SHOP_ALL, g as departments, m as campaign, s as btnInk, x as ATELIER } from "./router-BJgbnCCt.mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
// node_modules/.nitro/vite/services/ssr/assets/atelier-BTVrFmqh.js
var import_jsx_runtime = require_jsx_runtime();
function AtelierPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "grid lg:grid-cols-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col justify-end px-5 py-16 md:px-14 md:py-24",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-xs tracking-brand text-moon",
						children: "ABOUT"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-4 font-display text-5xl tracking-tight md:text-6xl",
						children: "یک فروشگاه، هر دسته"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-6 max-w-md text-sm leading-relaxed text-muted md:text-base",
						children: "Lunora ویترین یک صنف نیست. پوشاک، کفش، خانه، آشپزخانه، دیجیتال، زیبایی و دسته‌هایی که هنوز خالی‌اند، همه این‌جا جا دارند. بعضی کالاها در تهران آماده‌اند و بعضی از مبدأ می‌آیند."
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "relative min-h-96 lg:min-h-screen",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: campaign.hero,
					alt: campaign.heroAlt,
					className: "absolute inset-0 h-full w-full object-cover"
				})
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-3 md:px-8 md:py-24",
			children: [
				["بدون سقف دسته", `${departments.length} دسته الان روی سایت است و بعداً بیشتر می‌شود.`],
				["زمان روشن", "موجود تهران دو تا چهار روز. ارسال از مبدأ ده تا هجده روز کاری."],
				["خرید ساده", "سبد، واتساپ، کارت‌به‌کارت یا پرداخت در محل برای تهران و کرج."]
			].map(([title, body]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "border-t border-line pt-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-base",
					children: title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-sm leading-relaxed text-muted",
					children: body
				})]
			}, title))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "bg-white",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto flex max-w-6xl flex-col gap-6 px-5 py-16 md:flex-row md:items-end md:justify-between md:px-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-3xl tracking-tight",
						children: "تهران"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-3 text-sm text-muted",
						children: [
							ATELIER.address,
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							ATELIER.hours
						]
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/contact",
						className: btnInk,
						children: "تماس"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/shop",
						search: SHOP_ALL,
						className: "text-sm underline underline-offset-4",
						children: "فروشگاه"
					})
				]
			})
		})
	] });
}
export { AtelierPage as component };
