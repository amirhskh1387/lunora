import { r as __toESM } from "../_runtime.mjs";
import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { C as SHOP_ALL, E as whatsappLink, S as PROVINCES, T as shippingFee, _ as getProduct, a as cartSubtotal, c as btnLine, d as normalizePhone, f as normalizePostal, l as fieldClass, o as useShop, p as toman, s as btnInk, w as isLocalProvince, x as ATELIER } from "./router-BJgbnCCt.mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
// node_modules/.nitro/vite/services/ssr/assets/checkout-t9raOykZ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var emptyCustomer = {
	name: "",
	phone: "",
	province: "",
	city: "",
	address: "",
	postal: ""
};
function makeId() {
	return `LN-${Math.floor(1e3 + Math.random() * 9e3)}`;
}
function validateCustomer(form) {
	const errors = {};
	if (form.name.trim().length < 3) errors.name = "نام را کامل بنویسید.";
	if (!/^09\d{9}$/.test(normalizePhone(form.phone))) errors.phone = "موبایل را با ۰۹ و یازده رقم بنویسید.";
	if (!form.province) errors.province = "استان را انتخاب کنید.";
	if (form.city.trim().length < 2) errors.city = "شهر را بنویسید.";
	if (form.address.trim().length < 8) errors.address = "آدرس را دقیق‌تر بنویسید.";
	if (!/^\d{10}$/.test(normalizePostal(form.postal))) errors.postal = "کد پستی ده رقم است.";
	return errors;
}
function CheckoutPage() {
	const cart = useShop((state) => state.cart);
	const hydrated = useShop((state) => state.hydrated);
	const placeOrder = useShop((state) => state.placeOrder);
	const [step, setStep] = (0, import_react.useState)(1);
	const [form, setForm] = (0, import_react.useState)(emptyCustomer);
	const [errors, setErrors] = (0, import_react.useState)({});
	const [shipping, setShipping] = (0, import_react.useState)("post");
	const [payment, setPayment] = (0, import_react.useState)("gateway");
	const [note, setNote] = (0, import_react.useState)("");
	const [paying, setPaying] = (0, import_react.useState)(false);
	const [done, setDone] = (0, import_react.useState)(null);
	const subtotal = cartSubtotal(cart);
	const fee = shippingFee(subtotal, shipping);
	const total = subtotal + fee;
	const local = isLocalProvince(form.province);
	function patch(partial) {
		setForm((current) => ({
			...current,
			...partial
		}));
		if (partial.province && !isLocalProvince(partial.province)) {
			setShipping("post");
			setPayment((pay) => pay === "cod" ? "gateway" : pay);
		}
	}
	async function place() {
		const lines = cart.flatMap((line) => {
			const product = getProduct(line.slug);
			if (!product) return [];
			return [{
				slug: product.slug,
				name: product.name,
				qty: line.qty,
				size: line.size,
				price: product.price
			}];
		});
		if (lines.length === 0) return;
		if (payment === "gateway") {
			setPaying(true);
			await new Promise((resolve) => setTimeout(resolve, 900));
			setPaying(false);
		}
		const order = {
			id: makeId(),
			createdAt: (/* @__PURE__ */ new Date()).toISOString(),
			lines,
			customer: {
				...form,
				name: form.name.trim(),
				phone: normalizePhone(form.phone),
				city: form.city.trim(),
				address: form.address.trim(),
				postal: normalizePostal(form.postal)
			},
			shipping,
			payment,
			note: note.trim(),
			subtotal,
			shippingFee: fee,
			total
		};
		placeOrder(order);
		setDone(order);
	}
	function onSubmit(event) {
		event.preventDefault();
		if (step === 1) {
			const nextErrors = validateCustomer(form);
			setErrors(nextErrors);
			if (Object.keys(nextErrors).length > 0) return;
			setStep(2);
			return;
		}
		if (step === 2) {
			if (!local && (shipping === "courier" || payment === "cod")) return;
			setStep(3);
			return;
		}
		place();
	}
	if (!hydrated) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "min-h-screen" });
	if (done) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Receipt, { order: done });
	if (cart.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto flex min-h-screen max-w-xl flex-col items-center justify-center px-6 text-center",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "font-display text-4xl",
			children: "سبد خالی است"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/shop",
			search: SHOP_ALL,
			className: "mt-8 text-sm underline underline-offset-4",
			children: "بازگشت به مجموعه"
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto grid max-w-6xl gap-12 px-5 py-12 md:px-8 md:py-16 lg:grid-cols-[1.2fr_0.8fr]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			onSubmit,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs tracking-brand text-muted",
					children: [
						"۰",
						step,
						" از ۰۳"
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-3 font-display text-5xl",
					children: step === 1 ? "مشخصات" : step === 2 ? "ارسال و پرداخت" : "بازبینی"
				}),
				step === 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-10 grid gap-6 sm:grid-cols-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "نام و نام خانوادگی",
							error: errors.name,
							className: "sm:col-span-2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: fieldClass,
								value: form.name,
								autoComplete: "name",
								onChange: (event) => patch({ name: event.target.value })
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "موبایل",
							error: errors.phone,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: fieldClass,
								value: form.phone,
								inputMode: "tel",
								autoComplete: "tel",
								placeholder: "0912...",
								onChange: (event) => patch({ phone: event.target.value })
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "استان",
							error: errors.province,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								className: fieldClass,
								value: form.province,
								onChange: (event) => patch({ province: event.target.value }),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "",
									children: "انتخاب استان"
								}), PROVINCES.map((province) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: province,
									children: province
								}, province))]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "شهر",
							error: errors.city,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: fieldClass,
								value: form.city,
								autoComplete: "address-level2",
								onChange: (event) => patch({ city: event.target.value })
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "کد پستی",
							error: errors.postal,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: fieldClass,
								value: form.postal,
								inputMode: "numeric",
								autoComplete: "postal-code",
								onChange: (event) => patch({ postal: event.target.value })
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "آدرس",
							error: errors.address,
							className: "sm:col-span-2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								className: "min-h-24 w-full border-b border-line bg-transparent py-3 text-sm outline-none focus:border-ink",
								value: form.address,
								autoComplete: "street-address",
								onChange: (event) => patch({ address: event.target.value })
							})
						})
					]
				}) : null,
				step === 2 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-10 grid gap-10",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
							className: "text-sm",
							children: "ارسال"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 grid gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choice, {
								name: "ship",
								checked: shipping === "post",
								onChange: () => setShipping("post"),
								title: "پست پیشتاز",
								detail: subtotal >= ATELIER.freeShippingFrom ? "رایگان" : toman(ATELIER.postFee)
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choice, {
								name: "ship",
								checked: shipping === "courier",
								disabled: !local,
								onChange: () => setShipping("courier"),
								title: "پیک تهران و کرج",
								detail: local ? subtotal >= ATELIER.freeShippingFrom ? "رایگان" : toman(ATELIER.courierFee) : "فقط تهران و البرز"
							})]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
							className: "text-sm",
							children: "پرداخت"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 grid gap-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choice, {
									name: "pay",
									checked: payment === "gateway",
									onChange: () => setPayment("gateway"),
									title: "درگاه بانکی",
									detail: "شبیه‌سازی اتصال، بدون برداشت واقعی"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choice, {
									name: "pay",
									checked: payment === "card",
									onChange: () => setPayment("card"),
									title: "کارت به کارت",
									detail: ATELIER.cardNumber
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choice, {
									name: "pay",
									checked: payment === "cod",
									disabled: !local,
									onChange: () => setPayment("cod"),
									title: "پرداخت در محل",
									detail: local ? "هنگام تحویل" : "فقط تهران و البرز"
								})
							]
						})] }),
						payment === "card" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "border border-line bg-ivory p-5 text-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
									"مبلغ را به نام ",
									ATELIER.cardName,
									" واریز کنید. آتلیه پس از دیدن رسید، ارسال را شروع می‌کند."
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-3 font-display text-2xl tabular-nums tracking-wide",
									children: ATELIER.cardNumber
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "mt-4 text-sm underline underline-offset-4",
									onClick: () => {
										navigator.clipboard.writeText(ATELIER.cardNumber);
										toast("شماره کارت کپی شد");
									},
									children: "کپی شماره"
								})
							]
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mb-2 block text-xs text-muted",
								children: "یادداشت برای آتلیه"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								className: "min-h-24 w-full border-b border-line bg-transparent py-3 text-sm outline-none focus:border-ink",
								value: note,
								onChange: (event) => setNote(event.target.value)
							})]
						})
					]
				}) : null,
				step === 3 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-10 text-sm leading-relaxed",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-3xl",
							children: form.name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-3 text-muted",
							children: [
								form.province,
								"، ",
								form.city,
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
								form.address,
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
								normalizePostal(form.postal),
								" · ",
								normalizePhone(form.phone)
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-6",
							children: [
								shipping === "post" ? "پست پیشتاز" : "پیک تهران و کرج",
								" ·",
								" ",
								payment === "gateway" ? "درگاه بانکی" : payment === "card" ? "کارت به کارت" : "پرداخت در محل"
							]
						}),
						note ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-3 text-muted",
							children: ["یادداشت: ", note]
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "mt-6 underline underline-offset-4",
							onClick: () => setStep(1),
							children: "ویرایش مشخصات"
						})
					]
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-10 flex flex-wrap items-center gap-4",
					children: [step > 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: btnLine,
						onClick: () => setStep((value) => value - 1),
						children: "بازگشت"
					}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "submit",
						className: btnInk,
						disabled: paying,
						children: step < 3 ? "ادامه" : paying ? "در حال اتصال…" : "ثبت سفارش"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-6 max-w-md text-xs leading-relaxed text-muted",
					children: "سفارش روی همین دستگاه ذخیره می‌شود تا درگاه بانکی واقعی وصل شود. پرداخت آزمایشی چیزی از حساب کم نمی‌کند."
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
			className: "h-fit border-t border-line pt-8 lg:border-t-0 lg:border-s lg:ps-10 lg:pt-0",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-3xl",
					children: "سفارش"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-6 divide-y divide-line",
					children: cart.map((line) => {
						const product = getProduct(line.slug);
						if (!product) return null;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex items-center justify-between gap-4 py-4 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								product.name,
								line.size ? ` · ${line.size}` : "",
								" × ",
								line.qty
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "tabular-nums",
								children: toman(product.price * line.qty)
							})]
						}, line.id);
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 flex justify-between text-sm text-muted",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "ارسال" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "tabular-nums",
						children: fee === 0 ? "رایگان" : toman(fee)
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 flex justify-between border-t border-line pt-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "قابل پرداخت" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-display text-2xl tabular-nums",
						children: toman(total)
					})]
				})
			]
		})]
	});
}
function Field({ label, error, children, className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: className ?? "",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "mb-2 block text-xs text-muted",
				children: label
			}),
			children,
			error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "mt-2 block text-xs",
				children: error
			}) : null
		]
	});
}
function Choice({ name, title, detail, checked, disabled, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: `flex min-h-14 items-center justify-between gap-4 border px-4 py-3 text-sm ${checked ? "border-ink" : "border-line"} ${disabled ? "opacity-40" : ""}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "flex items-center gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				type: "radio",
				name,
				checked,
				disabled,
				onChange,
				className: "accent-ink"
			}), title]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-xs text-muted",
			children: detail
		})]
	});
}
function orderText(order) {
	const ship = order.shipping === "post" ? "پست پیشتاز" : "پیک";
	const pay = order.payment === "cod" ? "پرداخت در محل" : order.payment === "card" ? "کارت به کارت" : "درگاه";
	return [
		`سلام Lunora، سفارش ${order.id}`,
		...order.lines.map((line) => `${line.name}${line.size ? ` سایز ${line.size}` : ""} × ${line.qty}`),
		`جمع: ${toman(order.total)}`,
		`ارسال: ${ship}`,
		`پرداخت: ${pay}`,
		`${order.customer.name} · ${order.customer.phone}`,
		`${order.customer.province}، ${order.customer.city}، ${order.customer.address}، ${order.customer.postal}`,
		order.note ? `یادداشت: ${order.note}` : ""
	].filter(Boolean).join("\n");
}
function Receipt({ order }) {
	const text = orderText(order);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-xl px-5 py-20 text-center md:py-28",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs tracking-brand text-brass",
				children: "ثبت شد"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-4 font-display text-5xl",
				children: order.id
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-6 text-sm leading-relaxed text-muted",
				children: "آتلیه سفارش را روی همین دستگاه نگه داشته است. برای هماهنگی واقعی، خلاصه را در واتساپ بفرستید."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-8 font-display text-3xl tabular-nums",
				children: toman(order.total)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-10 flex flex-col gap-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: whatsappLink(text),
						target: "_blank",
						rel: "noreferrer",
						className: btnInk,
						children: "ارسال خلاصه در واتساپ"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: btnLine,
						onClick: () => {
							navigator.clipboard.writeText(text);
							toast("خلاصه سفارش کپی شد");
						},
						children: "کپی خلاصه"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/orders",
						className: "py-3 text-sm underline underline-offset-4",
						children: "سفارش‌های ذخیره‌شده"
					})
				]
			})
		]
	});
}
export { CheckoutPage as component };
