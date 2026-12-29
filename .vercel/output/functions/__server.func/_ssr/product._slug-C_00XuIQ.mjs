import { r as __toESM } from "../_runtime.mjs";
import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { C as SHOP_ALL, E as whatsappLink, _ as getProduct, b as relatedTo, c as btnLine, h as categoryLabel, n as Route, o as useShop, p as toman, s as btnInk, v as leadLabel } from "./router-BJgbnCCt.mjs";
import { n as cn, t as ProductCard } from "./product-card-4owPoCE7.mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
// node_modules/.nitro/vite/services/ssr/assets/product._slug-C_00XuIQ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ProductPage() {
	const { slug } = Route.useParams();
	const product = getProduct(slug);
	const add = useShop((state) => state.add);
	const [size, setSize] = (0, import_react.useState)(void 0);
	const [sizeError, setSizeError] = (0, import_react.useState)(false);
	if (!product) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto flex min-h-screen max-w-xl flex-col items-center justify-center px-6 text-center",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "font-display text-4xl",
			children: "این قطعه در مجموعه نیست"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/shop",
			search: SHOP_ALL,
			className: "mt-8 text-sm underline underline-offset-4",
			children: "بازگشت به مجموعه"
		})]
	});
	const related = relatedTo(product.slug);
	const installment = Math.round(product.price / 4);
	const question = whatsappLink(`سلام Lunora، دربارهٔ «${product.name}» سؤال دارم.`);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "grid lg:grid-cols-12",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "bg-sand lg:col-span-7",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: product.image,
				alt: product.alt,
				className: "aspect-portrait w-full object-cover"
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "px-5 py-10 lg:col-span-5 lg:px-12 lg:py-16",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs text-muted",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/",
							className: "hover:text-ink",
							children: "خانه"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "px-2",
							children: "/"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/shop",
							search: SHOP_ALL,
							className: "hover:text-ink",
							children: categoryLabel[product.category]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-8 text-xs tracking-widest text-muted",
					children: product.nameEn
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-2 font-display text-5xl",
					children: product.name
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-5 text-sm leading-relaxed text-muted",
					children: product.blurb
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-8 font-display text-3xl tabular-nums",
					children: toman(product.price)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-2 text-xs text-muted",
					children: [
						"یا ",
						toman(installment),
						" در هر قسط، چهار قسط هماهنگ با آتلیه"
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
					className: "mt-8 grid grid-cols-2 gap-4 border-y border-line py-5 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "text-xs text-muted",
						children: "مبدأ"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
						className: "mt-1",
						children: product.origin
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "text-xs text-muted",
						children: leadLabel(product.lead)
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
						className: "mt-1",
						children: product.leadTime
					})] })]
				}),
				product.sizes ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-baseline justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm",
								children: "سایز"
							}), product.sizeNote ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted",
								children: product.sizeNote
							}) : null]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-3 flex gap-2",
							children: product.sizes.map((option) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									setSize(option);
									setSizeError(false);
								},
								className: cn("h-11 min-w-11 px-4 text-sm", size === option ? "bg-ink text-paper" : "border border-line hover:border-ink"),
								children: option
							}, option))
						}),
						sizeError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-xs",
							children: "سایز را انتخاب کنید."
						}) : null
					]
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8 flex flex-col gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: btnInk,
						onClick: () => {
							if (product.sizes?.length && !size) {
								setSizeError(true);
								return;
							}
							const result = add(product.slug, size);
							if (!result.ok) toast(result.reason);
						},
						children: "افزودن به سبد"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: question,
						target: "_blank",
						rel: "noreferrer",
						className: btnLine,
						children: "پرسش در واتساپ"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-4 text-xs text-muted",
					children: [product.stock, " عدد در این سری"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-10 text-sm leading-relaxed",
					children: product.story
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8 border-t border-line",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
							className: "group border-b border-line py-4",
							open: true,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("summary", {
								className: "flex cursor-pointer items-center justify-between text-sm",
								children: [
									"جنس و جزئیات",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "mark-shut text-muted",
										children: "+"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "mark-open text-muted",
										children: "–"
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
								className: "mt-4 grid gap-3",
								children: product.details.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex justify-between gap-6 text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
										className: "text-muted",
										children: row.label
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
										className: "text-end",
										children: row.value
									})]
								}, row.label))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
							className: "group border-b border-line py-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("summary", {
								className: "flex cursor-pointer items-center justify-between text-sm",
								children: [
									"ارسال",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "mark-shut text-muted",
										children: "+"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "mark-open text-muted",
										children: "–"
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-4 text-sm leading-relaxed text-muted",
								children: [
									product.lead === "tehran" ? "این قطعه در تهران است و پس از ثبت، دو تا چهار روز کاری به دستتان می‌رسد." : "این قطعه بعد از سفارش از آتلیهٔ مبدأ ارسال می‌شود. آماده‌سازی ده تا هجده روز کاری است و بعد، ارسال داخلی شروع می‌شود.",
									" ",
									"بالای شش میلیون تومان، ارسال رایگان است."
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
							className: "group border-b border-line py-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("summary", {
								className: "flex cursor-pointer items-center justify-between text-sm",
								children: [
									"بازگشت",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "mark-shut text-muted",
										children: "+"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "mark-open text-muted",
										children: "–"
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-4 text-sm leading-relaxed text-muted",
								children: product.lead === "tehran" ? "تا هفت روز، اگر استفاده نشده و بسته‌بندی سالم باشد، پس می‌گیریم." : "اگر در مسیر آسیب ببیند تعویض می‌کنیم. بازگشت سلیقه‌ای برای قطعه‌های مبدأ، به‌خاطر مسیر بین‌المللی، ممکن نیست."
							})]
						})
					]
				})
			]
		})]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mx-auto max-w-7xl px-5 py-20 md:px-8",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "font-display text-4xl",
			children: "در کنارش"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-10 grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-3 md:gap-x-6",
			children: related.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductCard, { product: item }, item.slug))
		})]
	})] });
}
export { ProductPage as component };
