import { r as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { E as whatsappLink, d as normalizePhone, l as fieldClass, s as btnInk, x as ATELIER } from "./router-BJgbnCCt.mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
// node_modules/.nitro/vite/services/ssr/assets/contact-B5auwR0S.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ContactPage() {
	const [sent, setSent] = (0, import_react.useState)(false);
	const [name, setName] = (0, import_react.useState)("");
	const [phone, setPhone] = (0, import_react.useState)("");
	const [message, setMessage] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	function onSubmit(event) {
		event.preventDefault();
		if (name.trim().length < 2 || message.trim().length < 4) {
			setError("نام و پیام را بنویسید.");
			return;
		}
		if (phone.trim() && !/^09\d{9}$/.test(normalizePhone(phone))) {
			setError("اگر شماره می‌نویسید، با ۰۹ باشد.");
			return;
		}
		setError("");
		setSent(true);
	}
	const wa = whatsappLink(`سلام Lunora، ${name ? `من ${name.trim()} هستم. ` : ""}${message.trim()}`);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto grid max-w-6xl gap-16 px-5 py-16 md:px-8 md:py-24 lg:grid-cols-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs tracking-brand text-muted",
				children: "CONTACT"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-3 font-display text-5xl",
				children: "هماهنگی"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-6 max-w-md text-sm leading-relaxed text-muted",
				children: "برای بازدید، سؤال اندازه، یا پیگیری سفارش. آتلیه شلوغ نیست؛ جواب را خودمان می‌دهیم."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
				className: "mt-10 grid gap-5 text-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "text-xs text-muted",
							children: "آدرس"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "mt-1",
							children: ATELIER.address
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
							className: "text-muted",
							children: ATELIER.hours
						})
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "text-xs text-muted",
						children: "تلفن"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
						className: "mt-1",
						children: ATELIER.phoneDisplay
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "text-xs text-muted",
						children: "نامه"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
						className: "mt-1",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							className: "underline underline-offset-4",
							href: `mailto:${ATELIER.email}`,
							children: ATELIER.email
						})
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "text-xs text-muted",
						children: "اینستاگرام"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
						className: "mt-1",
						children: ["@", ATELIER.instagram]
					})] })
				]
			})
		] }), sent ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "border border-line bg-ivory p-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-4xl",
					children: "رسید"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-sm leading-relaxed text-muted",
					children: "پیامتان این‌جا ماند. برای این‌که آتلیه واقعاً ببیندش، همان متن را در واتساپ بفرستید."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: wa,
					target: "_blank",
					rel: "noreferrer",
					className: `${btnInk} mt-8`,
					children: "فرستادن در واتساپ"
				})
			]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			onSubmit,
			className: "flex flex-col gap-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mb-2 block text-xs text-muted",
					children: "نام"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					className: fieldClass,
					value: name,
					onChange: (event) => setName(event.target.value),
					autoComplete: "name"
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mb-2 block text-xs text-muted",
					children: "موبایل، اگر لازم است"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					className: fieldClass,
					value: phone,
					inputMode: "tel",
					onChange: (event) => setPhone(event.target.value),
					autoComplete: "tel"
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mb-2 block text-xs text-muted",
					children: "پیام"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
					className: "min-h-32 w-full border-b border-line bg-transparent py-3 text-sm outline-none focus:border-ink",
					value: message,
					onChange: (event) => setMessage(event.target.value)
				})] }),
				error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs",
					children: error
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "submit",
					className: `${btnInk} self-start`,
					children: "ثبت پیام"
				})
			]
		})]
	});
}
export { ContactPage as component };
