import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
// node_modules/.nitro/vite/services/ssr/assets/journal-BNlMG0no.js
var import_jsx_runtime = require_jsx_runtime();
var essays = [{
	id: "range",
	kicker: "Lunora",
	title: "همهٔ دسته‌ها، یک ویترین",
	paragraphs: ["Lunora به یک دسته محدود نیست. پوشاک، کفش، خانه، دیجیتال، زیبایی و هر چه بعداً اضافه شود، در همین صفحه می‌آید. دسته‌ای که امروز خالی است، بسته نشده؛ موجودی‌اش در راه است.", "انتخاب هر قطعه جدا است، اما خرید یکی است: سبد، ارسال سراسری، و برای تهران و کرج پرداخت در محل."]
}, {
	id: "path",
	kicker: "ارسال",
	title: "تهران یا مبدأ",
	paragraphs: ["بعضی کالاها در تهران آماده‌اند و دو تا چهار روز کاری می‌رسند. بعضی بعد از سفارش شما از مبدأ می‌آیند و ده تا هجده روز کاری زمان می‌برند. این تفاوت روی خود کالا نوشته شده، نه بعد از پرداخت.", "اگر در مسیر آسیب ببیند، تعویض با ماست. موجود تهران تا هفت روز، در صورت بسته‌بندی سالم، قابل بازگشت است."]
}];
function JournalPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-3xl px-5 py-16 md:px-8 md:py-24",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs tracking-brand text-muted",
				children: "JOURNAL"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-3 font-display text-5xl",
				children: "ژورنال"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-16 flex flex-col gap-20",
				children: essays.map((essay) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					id: essay.id,
					className: "border-t border-line pt-10",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs tracking-brand text-muted",
							children: essay.kicker
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-3 font-display text-4xl",
							children: essay.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-8 flex flex-col gap-5 text-sm leading-relaxed md:text-base",
							children: essay.paragraphs.map((paragraph) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: paragraph }, paragraph))
						})
					]
				}, essay.id))
			})
		]
	});
}
export { JournalPage as component };
