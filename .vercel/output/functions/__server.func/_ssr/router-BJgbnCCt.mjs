import { r as __toESM } from "../_runtime.mjs";
import { _ as createFileRoute, d as HeadContent, f as useRouterState, g as lazyRouteComponent, h as Outlet, m as createRouter, u as Scripts, v as createRootRoute, x as useRouter, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Search, c as Minus, i as ShoppingBag, l as Menu, r as TriangleAlert, s as Plus, t as X, u as Heart } from "../_libs/lucide-react.mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { a as union, i as string, n as number, r as object, t as literal } from "../_libs/zod.mjs";
import { a as DialogOverlay, i as DialogDescription, n as DialogClose, o as DialogPortal, r as DialogContent, s as DialogTitle, t as Dialog } from "../_libs/@radix-ui/react-dialog+[...].mjs";
import { n as toast, t as Toaster } from "../_libs/sonner.mjs";
import { n as create, t as persist } from "../_libs/zustand.mjs";
// node_modules/.nitro/vite/services/ssr/assets/router-BJgbnCCt.js
var import_jsx_runtime = require_jsx_runtime();
var import_react = /* @__PURE__ */ __toESM(require_react());
var __defProp = Object.defineProperty;
var __exportAll = (all, flags) => {
	let target = Object.setPrototypeOf({}, null);
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!(flags & 1)) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return flags & 2 ? target : Object.preventExtensions(target);
};
var FALLBACK_MESSAGE = "اتفاق غیرمنتظره‌ای افتاد. یک بار دیگر صفحه را باز کنید.";
function errorMessage(error) {
	if (error instanceof Error && error.message) return error.message;
	if (typeof error === "string" && error) return error;
	return FALLBACK_MESSAGE;
}
function AppErrorComponent({ error }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex min-h-screen flex-col items-center justify-center gap-3 bg-paper px-6 text-center text-ink",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {
				className: "size-8 text-brass",
				strokeWidth: 1.5,
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-3xl",
				children: "وقفهٔ کوتاه"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-md text-sm break-words text-muted",
				children: errorMessage(error)
			})
		]
	});
}
/**
* Path-based preview hosts serve the dev server under `/{port_id}/` and strip
* that prefix before forwarding, so SSR sees `/` while the browser URL keeps the
* prefix. TanStack Start resets `basepath` on hydration, so a `rewrite` keeps
* client routing and generated links aligned with the public URL.
*/
var PATH_BASED_PREVIEW_HOSTS = /* @__PURE__ */ new Set([
	"preview.grok.genai.mil",
	"preview.grok.mil",
	"preview.grokgsac.com"
]);
var PORT_ID_PREFIX = /^\/hds-[a-z0-9]+-\d+-[a-z0-9]+(?=\/|$)/i;
function previewPathPrefix(hostname, pathname) {
	if (!PATH_BASED_PREVIEW_HOSTS.has(hostname.toLowerCase())) return void 0;
	return PORT_ID_PREFIX.exec(pathname)?.[0];
}
function prefixRewrite(prefix) {
	return {
		input: ({ url }) => {
			if (url.pathname === prefix) url.pathname = "/";
			else if (url.pathname.startsWith(`${prefix}/`)) url.pathname = url.pathname.slice(prefix.length);
			return url;
		},
		output: ({ url }) => {
			url.pathname = `${prefix}${url.pathname}`;
			return url;
		}
	};
}
function previewPathRewrite() {
	if (typeof window === "undefined") return void 0;
	const prefix = previewPathPrefix(window.location.hostname, window.location.pathname);
	return prefix ? prefixRewrite(prefix) : void 0;
}
/**
* App-wide client provider mounted once near the root (in `src/routes/__root.tsx`):
*
*   <AuthProvider><Outlet /></AuthProvider>
*
* Better Auth's React client (`@/lib/auth/client`) needs NO context provider —
* its `useSession()` works standalone — so this is a passthrough today. It's
* kept as the single, stable mount point for any future client-side providers
* (e.g. a toast or theme provider) without churning the root shell.
*/
function AuthProvider({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
}
var CONNECTOR_TOKEN_READY_EVENT = "grok:connector-token-ready";
function isGrokEmbedderOrigin(origin) {
	try {
		const url = new URL(origin);
		if (url.protocol !== "https:" && url.protocol !== "http:") return false;
		const host = url.hostname.toLowerCase();
		if (host === "grok.com" || host.endsWith(".grok.com")) return true;
		if (host === "localhost" || host === "127.0.0.1" || host === "[::1]") return true;
		return false;
	} catch {
		return false;
	}
}
function isSandboxPreviewGuestHost(hostname) {
	const host = hostname.toLowerCase();
	return host === "grok-sandbox.com" || host.endsWith(".grok-sandbox.com");
}
function isRemintPreviewPair(guestHost, parentHost) {
	const guest = guestHost.toLowerCase();
	const parent = parentHost.toLowerCase();
	const i = guest.indexOf(".preview.");
	if (i <= 0) return false;
	const label = guest.slice(0, i);
	const rest = guest.slice(i + 9);
	if (label.includes(".") || !rest.includes(".")) return false;
	return parent === rest || parent === `grok.${rest}`;
}
function resolveParentEmbedderOrigin(parentIsSelf, referrer, ancestorOrigin, guestHostname = "") {
	if (parentIsSelf) return null;
	for (const candidate of [referrer, ancestorOrigin ?? ""].filter(Boolean)) try {
		const url = new URL(candidate.includes("://") ? candidate : `https://${candidate}`);
		if (url.protocol !== "https:" && url.protocol !== "http:") continue;
		if (isGrokEmbedderOrigin(url.origin)) return url.origin;
		if (isSandboxPreviewGuestHost(guestHostname) || isRemintPreviewPair(guestHostname, url.hostname)) return url.origin;
	} catch {}
	return null;
}
/**
* Guest side of the grok-web ↔ sandbox preview postMessage bridge.
*
* Activates only when this page is framed by an allowlisted Grok embedder.
* Top-level runs (download/export, local `npm run dev`, deployed sites) noop.
*/
var PREVIEW_BRIDGE_CHANNEL = "grok-preview-bridge";
var EnvelopeSchema = object({
	channel: literal(PREVIEW_BRIDGE_CHANNEL),
	version: number().int().positive(),
	type: string().min(1)
});
var HelloSchema = EnvelopeSchema.extend({ type: literal("hello") });
var NavigateSchema = EnvelopeSchema.extend({
	type: literal("navigate"),
	path: string().min(1)
});
var HistorySchema = EnvelopeSchema.extend({
	type: literal("history"),
	delta: union([literal(-1), literal(1)])
});
var ConnectorTokenReadySchema = EnvelopeSchema.extend({ type: literal("connector-token-ready") });
function isSafeBridgePath(path) {
	if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\")) return false;
	try {
		return new URL(path, "https://preview.invalid").origin === "https://preview.invalid";
	} catch {
		return false;
	}
}
/**
* Origin of the Grok embedder framing this page, or null when the page runs
* top-level (download/export, local `npm run dev`, deployed sites) or under a
* non-Grok parent. Client-only; null during SSR.
*/
function resolveCurrentEmbedderOrigin() {
	if (typeof window === "undefined") return null;
	const ancestorOrigin = typeof location.ancestorOrigins !== "undefined" && location.ancestorOrigins.length > 0 ? location.ancestorOrigins[0] : null;
	return resolveParentEmbedderOrigin(window.parent === window, document.referrer, ancestorOrigin, window.location.hostname);
}
/**
* Install host↔guest messaging. Returns a dispose function.
* Noops (returns a no-op dispose) when not embedded under a Grok parent.
*/
function installPreviewHostBridge(options = {}) {
	const parentOrigin = resolveCurrentEmbedderOrigin();
	if (parentOrigin === null) return () => {};
	const ROOT_STATE_KEY = "__grokPreviewBridgeRoot";
	const originalPushState = window.history.pushState.bind(window.history);
	const originalReplaceState = window.history.replaceState.bind(window.history);
	const isAtHistoryRoot = () => {
		const state = window.history.state;
		return Boolean(state && typeof state === "object" && state[ROOT_STATE_KEY] === true);
	};
	try {
		const current = window.history.state;
		if (!(current !== null && typeof current === "object" && Object.prototype.hasOwnProperty.call(current, ROOT_STATE_KEY))) {
			const isRoot = window.history.length <= 1;
			originalReplaceState(current && typeof current === "object" ? {
				...current,
				[ROOT_STATE_KEY]: isRoot
			} : { [ROOT_STATE_KEY]: isRoot }, "", window.location.href);
		}
	} catch {}
	const post = (message) => {
		window.parent.postMessage(message, parentOrigin);
	};
	const reportLocation = () => {
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "location",
			path: window.location.pathname || "/",
			search: window.location.search,
			hash: window.location.hash
		});
	};
	const reportRoutes = () => {
		const paths = options.getRoutePaths?.() ?? [];
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "routes",
			paths
		});
	};
	const defaultNavigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		try {
			const url = new URL(path, window.location.origin);
			if (url.origin !== window.location.origin) return;
			const next = `${url.pathname}${url.search}${url.hash}`;
			window.history.pushState(window.history.state, "", next);
			window.dispatchEvent(new PopStateEvent("popstate", { state: window.history.state }));
		} catch {}
	};
	const navigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		if (options.navigate) {
			options.navigate(path);
			return;
		}
		defaultNavigate(path);
	};
	const announce = () => {
		reportLocation();
		reportRoutes();
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "ready"
		});
	};
	const onHello = (data) => {
		if (!HelloSchema.safeParse(data).success) return;
		announce();
	};
	const onNavigate = (data) => {
		const parsed = NavigateSchema.safeParse(data);
		if (!parsed.success) return;
		navigate(parsed.data.path);
		queueMicrotask(reportLocation);
	};
	const onHistory = (data) => {
		const parsed = HistorySchema.safeParse(data);
		if (!parsed.success) return;
		if (parsed.data.delta === -1 && isAtHistoryRoot()) return;
		window.history.go(parsed.data.delta);
	};
	const onConnectorTokenReady = (data) => {
		if (!ConnectorTokenReadySchema.safeParse(data).success) return;
		window.dispatchEvent(new Event(CONNECTOR_TOKEN_READY_EVENT));
	};
	const hostMessageHandlers = /* @__PURE__ */ new Map([
		["hello", onHello],
		["navigate", onNavigate],
		["history", onHistory],
		["connector-token-ready", onConnectorTokenReady]
	]);
	const onMessage = (event) => {
		if (event.source !== window.parent) return;
		if (event.origin !== parentOrigin) return;
		const envelope = EnvelopeSchema.safeParse(event.data);
		if (!envelope.success || envelope.data.version !== 1) return;
		hostMessageHandlers.get(envelope.data.type)?.(event.data);
	};
	const onPopState = () => {
		reportLocation();
	};
	const onHashChange = () => {
		reportLocation();
	};
	window.history.pushState = (data, unused, url) => {
		const next = data && typeof data === "object" ? {
			...data,
			[ROOT_STATE_KEY]: false
		} : data;
		originalPushState(next, unused, url);
		reportLocation();
	};
	window.history.replaceState = (data, unused, url) => {
		const next = isAtHistoryRoot() ? {
			...data && typeof data === "object" ? data : {},
			[ROOT_STATE_KEY]: true
		} : data;
		originalReplaceState(next, unused, url);
		reportLocation();
	};
	window.addEventListener("message", onMessage);
	window.addEventListener("popstate", onPopState);
	window.addEventListener("hashchange", onHashChange);
	announce();
	return () => {
		window.removeEventListener("message", onMessage);
		window.removeEventListener("popstate", onPopState);
		window.removeEventListener("hashchange", onHashChange);
		window.history.pushState = originalPushState;
		window.history.replaceState = originalReplaceState;
	};
}
/** Collect static path patterns from a TanStack route tree (best-effort). */
function collectRoutePathsFromTree(routeTree) {
	const paths = /* @__PURE__ */ new Set();
	const walk = (node) => {
		if (!node || typeof node !== "object") return;
		const record = node;
		const full = typeof record.fullPath === "string" ? record.fullPath : typeof record.path === "string" ? record.path : null;
		if (full !== null && full !== "") paths.add(full.startsWith("/") ? full : `/${full}`);
		else if (full === "") paths.add("/");
		const children = record.children;
		if (Array.isArray(children)) for (const child of children) walk(child);
		else if (children && typeof children === "object") for (const child of Object.values(children)) walk(child);
	};
	walk(routeTree);
	return [...paths];
}
/**
* Mount once in `__root.tsx` so the Grok preview chrome can drive navigation
* (and later receive registered routes). Noops when the app is not embedded.
*/
function PreviewHostBridge() {
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		return installPreviewHostBridge({
			navigate: (path) => {
				router.history.push(path);
			},
			getRoutePaths: () => collectRoutePathsFromTree(router.routeTree)
		});
	}, [router]);
	return null;
}
var ATELIER = {
	name: "Lunora",
	nameFa: "لونورا",
	nameEn: "LUNORA",
	whatsapp: "989121234567",
	phoneDisplay: "۰۹۱۲ ۱۲۳ ۴۵۶۷",
	email: "hello@lunora.ir",
	instagram: "lunora.shop",
	address: "تهران، زعفرانیه، خیابان مقدس اردبیلی",
	hours: "شنبه تا چهارشنبه، ۱۲ تا ۱۹، با هماهنگی",
	cardNumber: "6037 9919 0001 2345",
	cardName: "Lunora",
	freeShippingFrom: 6e6,
	postFee: 19e4,
	courierFee: 25e4
};
var PROVINCES = [
	"آذربایجان شرقی",
	"آذربایجان غربی",
	"اردبیل",
	"اصفهان",
	"البرز",
	"ایلام",
	"بوشهر",
	"تهران",
	"چهارمحال و بختیاری",
	"خراسان جنوبی",
	"خراسان رضوی",
	"خراسان شمالی",
	"خوزستان",
	"زنجان",
	"سمنان",
	"سیستان و بلوچستان",
	"فارس",
	"قزوین",
	"قم",
	"کردستان",
	"کرمان",
	"کرمانشاه",
	"کهگیلویه و بویراحمد",
	"گلستان",
	"گیلان",
	"لرستان",
	"مازندران",
	"مرکزی",
	"هرمزگان",
	"همدان",
	"یزد"
];
function isLocalProvince(province) {
	return province === "تهران" || province === "البرز";
}
function whatsappLink(text) {
	return `https://wa.me/${ATELIER.whatsapp}?text=${encodeURIComponent(text)}`;
}
var SHOP_ALL = {
	cat: "all",
	sort: "fresh",
	q: ""
};
function shippingFee(subtotal, method) {
	if (subtotal <= 0) return 0;
	if (subtotal >= ATELIER.freeShippingFrom) return 0;
	return method === "courier" ? ATELIER.courierFee : ATELIER.postFee;
}
var departments = [
	{
		id: "women",
		label: "پوشاک زنانه",
		image: "/catalog/dress.jpg",
		alt: "پیراهن بلند طوسی روشن"
	},
	{
		id: "men",
		label: "پوشاک مردانه",
		image: "/catalog/shirt.jpg",
		alt: "پیراهن سفید تا شده"
	},
	{
		id: "shoes",
		label: "کفش",
		image: "/catalog/sneaker.jpg",
		alt: "اسنیکر سفید مینیمال"
	},
	{
		id: "bags",
		label: "کیف",
		image: "/catalog/bag.jpg",
		alt: "کیف چرمی ذغالی"
	},
	{
		id: "beauty",
		label: "زیبایی",
		image: "/catalog/serum.jpg",
		alt: "سرم و کرم شیشه‌ای مات"
	},
	{
		id: "scent",
		label: "عطر",
		image: "/catalog/perfume.jpg",
		alt: "شیشهٔ عطر هندسی"
	},
	{
		id: "home",
		label: "خانه",
		image: "/catalog/vase.jpg",
		alt: "گلدان سرامیک سفید"
	},
	{
		id: "kitchen",
		label: "آشپزخانه",
		image: "/catalog/kettle.jpg",
		alt: "کتری برقی مشکی مات"
	},
	{
		id: "tech",
		label: "دیجیتال",
		image: "/catalog/headphones.jpg",
		alt: "هدفون سفید روگوشی"
	},
	{
		id: "watch",
		label: "ساعت و زیور",
		soon: true
	},
	{
		id: "kids",
		label: "کودک",
		soon: true
	},
	{
		id: "sport",
		label: "ورزش",
		soon: true
	},
	{
		id: "books",
		label: "کتاب و تحریر",
		soon: true
	},
	{
		id: "wellness",
		label: "سلامت",
		soon: true
	}
];
var categoryLabel = Object.fromEntries(departments.map((item) => [item.id, item.label]));
var products = [
	{
		slug: "nora-dress",
		name: "پیراهن نورا",
		nameEn: "Nora",
		price: 345e4,
		category: "women",
		origin: "استانبول",
		lead: "origin",
		leadTime: "۱۰ تا ۱۸ روز کاری",
		blurb: "پیراهن پیراهنی بلند، برش تمیز، پارچهٔ سبک.",
		story: "یک تکه برای روز و عصر. بدون طرح اضافه. قد تا زیر زانو، یقهٔ باز و آستین مچی.",
		details: [
			{
				label: "جنس",
				value: "پنبه و الیاف تنفس‌پذیر"
			},
			{
				label: "قد",
				value: "حدود ۱۱۰ سانتی‌متر"
			},
			{
				label: "شستشو",
				value: "۳۰ درجه، پشت و رو"
			}
		],
		image: "/catalog/dress.jpg",
		alt: "پیراهن بلند طوسی روشن",
		stock: 12,
		sizes: [
			"XS",
			"S",
			"M",
			"L"
		],
		sizeNote: "سایز M برای دور سینه ۹۲."
	},
	{
		slug: "rain-shirt",
		name: "پیراهن راین",
		nameEn: "Rain",
		price: 228e4,
		category: "men",
		origin: "تهران",
		lead: "tehran",
		leadTime: "۲ تا ۴ روز کاری",
		blurb: "آکسفورد سفید، یقهٔ کلاسیک، مناسب هر روز.",
		story: "زیر کت یا تنها. پارچه کمی ضخیم است و بعد از شستشو فرم خود را نگه می‌دارد.",
		details: [
			{
				label: "جنس",
				value: "آکسفورد پنبه‌ای"
			},
			{
				label: "یقه",
				value: "کلاسیک"
			},
			{
				label: "شستشو",
				value: "۴۰ درجه"
			}
		],
		image: "/catalog/shirt.jpg",
		alt: "پیراهن سفید تا شده",
		stock: 16,
		sizes: [
			"S",
			"M",
			"L",
			"XL"
		],
		sizeNote: "سایز L برای قد حدود ۱۸۲."
	},
	{
		slug: "luna-sneaker",
		name: "اسنیکر لونا",
		nameEn: "Luna",
		price: 419e4,
		category: "shoes",
		origin: "پرتغال",
		lead: "origin",
		leadTime: "۱۰ تا ۱۸ روز کاری",
		blurb: "کفش چرم سفید، کف سبک، خط ساده.",
		story: "برای شهر. نه لوگو، نه جزئیات اضافه. با شلوار و پیراهن هر دو می‌نشیند.",
		details: [
			{
				label: "رویه",
				value: "چرم صاف"
			},
			{
				label: "کف",
				value: "لاستیک سبک"
			},
			{
				label: "قالب",
				value: "استاندارد، نه تنگ"
			}
		],
		image: "/catalog/sneaker.jpg",
		alt: "اسنیکر سفید",
		stock: 10,
		sizes: [
			"38",
			"39",
			"40",
			"41",
			"42",
			"43",
			"44"
		],
		sizeNote: "اگر بین دو سایز هستید، بزرگ‌تر را بردارید."
	},
	{
		slug: "arc-bag",
		name: "کیف آرک",
		nameEn: "Arc",
		price: 675e4,
		category: "bags",
		origin: "فلورانس",
		lead: "origin",
		leadTime: "۱۰ تا ۱۸ روز کاری",
		blurb: "کیف شانه‌ای ذغالی، برش هندسی، بند نازک.",
		story: "جا برای روزمره: کیف پول، تلفن، کلید. درش نرم می‌افتد و چرم با استفاده آرام‌تر می‌شود.",
		details: [
			{
				label: "چرم",
				value: "گوساله"
			},
			{
				label: "ابعاد",
				value: "۲۴ × ۱۵ × ۷ سانتی‌متر"
			},
			{
				label: "بند",
				value: "شانه‌ای"
			}
		],
		image: "/catalog/bag.jpg",
		alt: "کیف چرمی ذغالی",
		stock: 7
	},
	{
		slug: "clear-serum",
		name: "سرم کلیر",
		nameEn: "Clear",
		price: 198e4,
		category: "beauty",
		origin: "سئول",
		lead: "tehran",
		leadTime: "۲ تا ۴ روز کاری",
		blurb: "سرم صبح و کرم شب، بافت سبک، بدون عطر تند.",
		story: "دو ظرف برای یک عادت ساده. روی پوست چرب و مختلط آزمایش شده و لایهٔ چرب جا نمی‌گذارد.",
		details: [
			{
				label: "سرم",
				value: "۳۰ میلی‌لیتر"
			},
			{
				label: "کرم",
				value: "۵۰ میلی‌لیتر"
			},
			{
				label: "پوست",
				value: "انواع پوست"
			}
		],
		image: "/catalog/serum.jpg",
		alt: "ست مراقبت پوست مات",
		stock: 20
	},
	{
		slug: "luna-scent",
		name: "عطر لونا",
		nameEn: "Luna",
		price: 389e4,
		category: "scent",
		origin: "گراس",
		lead: "origin",
		leadTime: "۱۰ تا ۱۸ روز کاری",
		blurb: "رایحهٔ تمیز: چای سفید، مشک نرم، پوست مرکبات.",
		story: "شیشه هندسی و مایع روشن. برای پوست و برای اتاق، بدون شیرینی سنگین.",
		details: [
			{
				label: "حجم",
				value: "۵۰ میلی‌لیتر"
			},
			{
				label: "نت‌ها",
				value: "چای سفید، برگاموت، مشک"
			},
			{
				label: "ماندگاری",
				value: "حدود پنج ساعت"
			}
		],
		image: "/catalog/perfume.jpg",
		alt: "شیشه عطر شفاف",
		stock: 14
	},
	{
		slug: "hale-vase",
		name: "گلدان هاله",
		nameEn: "Hale",
		price: 164e4,
		category: "home",
		origin: "تهران",
		lead: "tehran",
		leadTime: "۲ تا ۴ روز کاری",
		blurb: "سرامیک مات سفید، فرم ساده، برای یک شاخه یا خالی.",
		story: "روی کنسول و میز کار می‌ایستد. لعاب یکدست است و لکهٔ آب را کمتر نشان می‌دهد.",
		details: [
			{
				label: "جنس",
				value: "سرامیک مات"
			},
			{
				label: "ارتفاع",
				value: "۲۸ سانتی‌متر"
			},
			{
				label: "دهانه",
				value: "حدود ۸ سانتی‌متر"
			}
		],
		image: "/catalog/vase.jpg",
		alt: "گلدان سفید",
		stock: 9
	},
	{
		slug: "line-kettle",
		name: "کتری لاین",
		nameEn: "Line",
		price: 274e4,
		category: "kitchen",
		origin: "توکیو",
		lead: "origin",
		leadTime: "۱۰ تا ۱۸ روز کاری",
		blurb: "کتری برقی مات، خاموش، ظرفیت یک لیتر.",
		story: "جوش آرام و بدنهٔ خنک‌شونده. برای آشپزخانه‌ای که وسیلهٔ براق نمی‌خواهد.",
		details: [
			{
				label: "ظرفیت",
				value: "۱ لیتر"
			},
			{
				label: "برق",
				value: "۲۲۰ ولت"
			},
			{
				label: "بدنه",
				value: "استیل با پوشش مات"
			}
		],
		image: "/catalog/kettle.jpg",
		alt: "کتری مشکی مات",
		stock: 8
	},
	{
		slug: "nova-phones",
		name: "هدفون نوا",
		nameEn: "Nova",
		price: 542e4,
		category: "tech",
		origin: "سئول",
		lead: "tehran",
		leadTime: "۲ تا ۴ روز کاری",
		blurb: "روگوشی سفید، حذف نویز، باتری حدود ۳۰ ساعت.",
		story: "سبک روی سر، تاشدنی داخل کیف. صدا متعادل است، نه بمِ اغراق‌شده.",
		details: [
			{
				label: "اتصال",
				value: "بلوتوث"
			},
			{
				label: "باتری",
				value: "حدود ۳۰ ساعت"
			},
			{
				label: "حذف نویز",
				value: "دارد"
			}
		],
		image: "/catalog/headphones.jpg",
		alt: "هدفون سفید",
		stock: 11
	}
];
function getProduct(slug) {
	return products.find((item) => item.slug === slug);
}
function leadLabel(lead) {
	return lead === "tehran" ? "موجود در تهران" : "ارسال از مبدأ";
}
function relatedTo(slug, count = 3) {
	const current = getProduct(slug);
	if (!current) return products.slice(0, count);
	const same = products.filter((item) => item.category === current.category && item.slug !== slug);
	const rest = products.filter((item) => item.category !== current.category);
	return [...same, ...rest].slice(0, count);
}
var campaign = {
	hero: "/catalog/hero.jpg",
	heroAlt: "اتاق روشن با نیمکت سفید، گلدان و چراغ نقره‌ای"
};
var FA = "۰۱۲۳۴۵۶۷۸۹";
var AR = "٠١٢٣٤٥٦٧٨٩";
function toEnDigits(value) {
	return value.replace(/[۰-۹٠-٩]/g, (ch) => {
		const fa = FA.indexOf(ch);
		if (fa >= 0) return String(fa);
		const ar = AR.indexOf(ch);
		return ar >= 0 ? String(ar) : ch;
	});
}
function toman(value) {
	return `${new Intl.NumberFormat("en-US").format(Math.round(value))} تومان`;
}
function normalizePhone(raw) {
	let digits = toEnDigits(raw).replace(/[^\d+]/g, "");
	if (digits.startsWith("+98")) digits = `0${digits.slice(3)}`;
	else if (digits.startsWith("0098")) digits = `0${digits.slice(4)}`;
	else if (digits.startsWith("98") && digits.length === 12) digits = `0${digits.slice(2)}`;
	else if (digits.startsWith("9") && digits.length === 10) digits = `0${digits}`;
	return digits;
}
function normalizePostal(raw) {
	return toEnDigits(raw).replace(/\D/g, "");
}
function formatWhen(iso) {
	return new Date(iso).toLocaleDateString("fa-IR", {
		year: "numeric",
		month: "long",
		day: "numeric"
	});
}
var btnInk = "inline-flex h-12 items-center justify-center bg-ink px-7 text-sm text-paper transition-colors duration-200 hover:bg-brass-deep disabled:cursor-not-allowed disabled:opacity-40";
var btnLine = "inline-flex h-12 items-center justify-center border border-ink bg-transparent px-7 text-sm text-ink transition-colors duration-200 hover:bg-ink hover:text-paper disabled:cursor-not-allowed disabled:opacity-40";
var fieldClass = "h-12 w-full border-b border-line bg-transparent text-sm text-ink outline-none placeholder:text-muted focus:border-ink";
var iconBtn = "inline-flex h-11 w-11 items-center justify-center text-ink transition-colors duration-200 hover:text-brass";
function lineId(slug, size) {
	return size ? `${slug}:${size}` : slug;
}
function qtyOf(cart, slug) {
	return cart.filter((line) => line.slug === slug).reduce((sum, line) => sum + line.qty, 0);
}
var useShop = create()(persist((set, get) => ({
	cart: [],
	wishlist: [],
	orders: [],
	hydrated: false,
	cartOpen: false,
	searchOpen: false,
	menuOpen: false,
	setCartOpen: (cartOpen) => set({
		cartOpen,
		searchOpen: false,
		menuOpen: false
	}),
	setSearchOpen: (searchOpen) => set({
		searchOpen,
		cartOpen: false,
		menuOpen: false
	}),
	setMenuOpen: (menuOpen) => set({
		menuOpen,
		cartOpen: false,
		searchOpen: false
	}),
	closeOverlays: () => set({
		cartOpen: false,
		searchOpen: false,
		menuOpen: false
	}),
	add: (slug, size) => {
		const product = getProduct(slug);
		if (!product) return {
			ok: false,
			reason: "این قطعه در مجموعه نیست"
		};
		if (product.sizes?.length && !size) return {
			ok: false,
			reason: "سایز را انتخاب کنید"
		};
		if (qtyOf(get().cart, slug) >= product.stock) return {
			ok: false,
			reason: "از این سری بیشتر موجود نیست"
		};
		const id = lineId(slug, size);
		set((state) => {
			return {
				cart: state.cart.find((line) => line.id === id) ? state.cart.map((line) => line.id === id ? {
					...line,
					qty: line.qty + 1
				} : line) : [...state.cart, {
					id,
					slug,
					qty: 1,
					size
				}],
				cartOpen: true,
				searchOpen: false,
				menuOpen: false
			};
		});
		return { ok: true };
	},
	setQty: (id, qty) => {
		const line = get().cart.find((item) => item.id === id);
		if (!line) return {
			ok: false,
			reason: "در سبد نیست"
		};
		const product = getProduct(line.slug);
		if (!product) return {
			ok: false,
			reason: "این قطعه در مجموعه نیست"
		};
		if (qty < 1) {
			set((state) => ({ cart: state.cart.filter((item) => item.id !== id) }));
			return { ok: true };
		}
		if (qtyOf(get().cart.filter((item) => item.id !== id), line.slug) + qty > product.stock) return {
			ok: false,
			reason: "از این سری بیشتر موجود نیست"
		};
		set((state) => ({ cart: state.cart.map((item) => item.id === id ? {
			...item,
			qty
		} : item) }));
		return { ok: true };
	},
	remove: (id) => set((state) => ({ cart: state.cart.filter((line) => line.id !== id) })),
	clearCart: () => set({ cart: [] }),
	toggleWish: (slug) => set((state) => ({ wishlist: state.wishlist.includes(slug) ? state.wishlist.filter((item) => item !== slug) : [...state.wishlist, slug] })),
	placeOrder: (order) => set((state) => ({
		orders: [order, ...state.orders],
		cart: [],
		cartOpen: false
	}))
}), {
	name: "lunora-shop",
	skipHydration: true,
	partialize: (state) => ({
		cart: state.cart,
		wishlist: state.wishlist,
		orders: state.orders
	})
}));
function cartCount(cart) {
	return cart.reduce((sum, line) => sum + line.qty, 0);
}
function cartSubtotal(cart) {
	return cart.reduce((sum, line) => {
		const product = getProduct(line.slug);
		return sum + (product ? product.price * line.qty : 0);
	}, 0);
}
function CartLines() {
	const cart = useShop((state) => state.cart);
	const hydrated = useShop((state) => state.hydrated);
	const setQty = useShop((state) => state.setQty);
	const remove = useShop((state) => state.remove);
	if (!hydrated) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "min-h-40 flex-1" });
	if (cart.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-1 flex-col items-start justify-center py-16",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-display text-3xl",
				children: "سبد خالی است"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 max-w-xs text-sm text-muted",
				children: "هنوز کالایی این‌جا نیست."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/shop",
				search: {
					cat: "all",
					sort: "fresh",
					q: ""
				},
				className: "mt-8 text-sm underline underline-offset-4",
				children: "ورود به مجموعه"
			})
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
		className: "flex flex-col",
		children: cart.map((line) => {
			const product = getProduct(line.slug);
			if (!product) return null;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "grid grid-cols-[5.5rem_1fr] gap-4 border-b border-line py-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/product/$slug",
					params: { slug: product.slug },
					className: "bg-sand",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: product.image,
						alt: "",
						className: "aspect-portrait w-full object-cover"
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex min-w-0 flex-col",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/product/$slug",
							params: { slug: product.slug },
							className: "font-display text-xl",
							children: product.name
						}), line.size ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-muted",
							children: ["سایز ", line.size]
						}) : null] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "text-xs text-muted underline underline-offset-4 hover:text-ink",
							onClick: () => remove(line.id),
							children: "حذف"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-auto flex items-center justify-between pt-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center border border-line",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									"aria-label": "کم کردن",
									className: "inline-flex h-11 w-11 items-center justify-center",
									onClick: () => {
										const result = setQty(line.id, line.qty - 1);
										if (!result.ok) toast(result.reason);
									},
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minus, {
										className: "size-3.5",
										strokeWidth: 1.5
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "w-6 text-center text-sm tabular-nums",
									children: line.qty
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									"aria-label": "زیاد کردن",
									className: "inline-flex h-11 w-11 items-center justify-center",
									onClick: () => {
										const result = setQty(line.id, line.qty + 1);
										if (!result.ok) toast(result.reason);
									},
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {
										className: "size-3.5",
										strokeWidth: 1.5
									})
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm tabular-nums",
							children: toman(product.price * line.qty)
						})]
					})]
				})]
			}, line.id);
		})
	});
}
var nav = [
	{
		to: "/shop",
		label: "فروشگاه",
		search: SHOP_ALL
	},
	{
		to: "/atelier",
		label: "درباره"
	},
	{
		to: "/journal",
		label: "ژورنال"
	},
	{
		to: "/contact",
		label: "تماس"
	}
];
function SiteChrome({ children }) {
	const pathname = useRouterState({ select: (state) => state.location.pathname });
	const cart = useShop((state) => state.cart);
	const wishlist = useShop((state) => state.wishlist);
	const hydrated = useShop((state) => state.hydrated);
	const cartOpen = useShop((state) => state.cartOpen);
	const searchOpen = useShop((state) => state.searchOpen);
	const menuOpen = useShop((state) => state.menuOpen);
	const setCartOpen = useShop((state) => state.setCartOpen);
	const setSearchOpen = useShop((state) => state.setSearchOpen);
	const setMenuOpen = useShop((state) => state.setMenuOpen);
	const closeOverlays = useShop((state) => state.closeOverlays);
	(0, import_react.useEffect)(() => {
		let alive = true;
		useShop.persist.rehydrate().finally(() => {
			if (alive) useShop.setState({ hydrated: true });
		});
		return () => {
			alive = false;
		};
	}, []);
	(0, import_react.useEffect)(() => {
		closeOverlays();
	}, [pathname, closeOverlays]);
	const count = hydrated ? cartCount(cart) : 0;
	const wishes = hydrated ? wishlist.length : 0;
	const subtotal = cartSubtotal(cart);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
			href: "#main",
			className: "sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-ink focus:px-4 focus:py-3 focus:text-paper",
			children: "رفتن به محتوا"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "sticky top-0 z-40",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "bg-ink px-4 py-2 text-center text-xs text-paper",
				children: "ارسال رایگان بالای ۶,۰۰۰,۰۰۰ تومان · پرداخت در محل، تهران و کرج"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "border-b border-line bg-paper/90 backdrop-blur-md",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto grid h-14 max-w-7xl grid-cols-[1fr_auto_1fr] items-center px-3 md:px-8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-6",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: `${iconBtn} md:hidden`,
								"aria-label": "منو",
								onClick: () => setMenuOpen(true),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, {
									className: "size-5",
									strokeWidth: 1.5
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
								className: "hidden items-center gap-6 text-sm md:flex",
								children: nav.slice(0, 3).map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: item.to,
									search: "search" in item ? item.search : void 0,
									className: pathname === item.to ? "text-moon" : "text-ink hover:text-moon",
									children: item.label
								}, item.to))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/",
							className: "font-display text-xl tracking-brand",
							children: "LUNORA"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-end",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: iconBtn,
									"aria-label": "جستجو",
									onClick: () => setSearchOpen(true),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {
										className: "size-5",
										strokeWidth: 1.5
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/wishlist",
									className: `relative ${iconBtn}`,
									"aria-label": "علاقه‌مندی‌ها",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, {
										className: "size-5",
										strokeWidth: 1.5,
										fill: wishes > 0 ? "currentColor" : "none"
									}), wishes > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "absolute top-1 end-1 text-xs tabular-nums text-moon",
										children: wishes
									}) : null]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									className: `relative ${iconBtn}`,
									"aria-label": "سبد",
									onClick: () => setCartOpen(true),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingBag, {
										className: "size-5",
										strokeWidth: 1.5
									}), count > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "absolute top-1 end-1 text-xs tabular-nums text-moon",
										children: count
									}) : null]
								})
							]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "no-scrollbar flex gap-5 overflow-x-auto border-t border-line px-4 py-2 md:px-8",
					children: departments.map((department) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/shop",
						search: {
							cat: department.id,
							sort: "fresh",
							q: ""
						},
						className: "shrink-0 text-xs text-muted hover:text-ink",
						children: department.label
					}, department.id))
				})]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchDialog, {
			open: searchOpen,
			onOpenChange: setSearchOpen
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuDialog, {
			open: menuOpen,
			onOpenChange: setMenuOpen
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
			open: cartOpen,
			onOpenChange: setCartOpen,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay, { className: "fixed inset-0 z-50 bg-ink/40" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
				className: "fixed inset-y-0 left-0 z-50 flex w-full max-w-md flex-col bg-paper px-5 py-5 outline-none sm:px-7",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
							className: "font-display text-3xl",
							children: "سبد"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogClose, {
							className: iconBtn,
							"aria-label": "بستن",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {
								className: "size-5",
								strokeWidth: 1.5
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
						className: "sr-only",
						children: "قطعات انتخاب‌شده برای خرید"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4 flex-1 overflow-y-auto",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartLines, {})
					}),
					hydrated && cart.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "border-t border-line pt-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-baseline justify-between text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-muted",
									children: "جمع قطعات"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "tabular-nums",
									children: toman(subtotal)
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-xs text-muted",
								children: "هزینهٔ ارسال در تسویه حساب مشخص می‌شود."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/checkout",
								className: "mt-5 flex h-12 items-center justify-center bg-ink text-sm text-paper hover:bg-brass-deep",
								children: "تسویه حساب"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/cart",
								className: "mt-3 flex h-12 items-center justify-center text-sm underline underline-offset-4",
								children: "مشاهدهٔ سبد"
							})
						]
					}) : null
				]
			})] })
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
			id: "main",
			children
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFooter, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster, {
			position: "top-center",
			offset: 88
		})
	] });
}
function SearchDialog({ open, onOpenChange }) {
	const [query, setQuery] = (0, import_react.useState)("");
	const inputRef = (0, import_react.useRef)(null);
	const results = (0, import_react.useMemo)(() => {
		const q = query.trim();
		if (!q) return products.slice(0, 4);
		const needle = q.toLowerCase();
		return products.filter((item) => item.name.includes(q) || item.nameEn.toLowerCase().includes(needle) || item.blurb.includes(q) || item.origin.includes(q));
	}, [query]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay, { className: "fixed inset-0 z-50 bg-ink/40" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, {
			className: "fixed inset-x-0 top-0 z-50 bg-paper px-5 pt-6 pb-8 outline-none md:px-10",
			onOpenAutoFocus: (event) => {
				event.preventDefault();
				inputRef.current?.focus();
			},
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-3xl",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
							className: "text-xs tracking-brand text-muted",
							children: "جستجو در مجموعه"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogClose, {
							className: iconBtn,
							"aria-label": "بستن",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {
								className: "size-5",
								strokeWidth: 1.5
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
						className: "sr-only",
						children: "جستجوی نام قطعه در مجموعهٔ فصل"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						ref: inputRef,
						value: query,
						onChange: (event) => setQuery(event.target.value),
						placeholder: "نام قطعه، جنس یا شهر",
						className: "mt-4 h-16 w-full border-b border-ink bg-transparent font-display text-3xl outline-none placeholder:text-muted"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-6 divide-y divide-line",
						children: results.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
							className: "py-8 text-sm text-muted",
							children: "در این فصل چنین قطعه‌ای نداریم."
						}) : results.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/product/$slug",
							params: { slug: item.slug },
							className: "flex items-center gap-4 py-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: item.image,
									alt: "",
									className: "h-20 w-16 object-cover"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "flex-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block font-display text-2xl",
										children: item.name
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs text-muted",
										children: item.origin
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-sm tabular-nums",
									children: toman(item.price)
								})
							]
						}) }, item.slug))
					})
				]
			})
		})] })
	});
}
function MenuDialog({ open, onOpenChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay, { className: "fixed inset-0 z-50 bg-ink/40" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "fixed inset-0 z-50 flex flex-col bg-paper px-6 py-5 outline-none",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
						className: "font-display text-xl tracking-brand",
						children: "LUNORA"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogClose, {
						className: iconBtn,
						"aria-label": "بستن",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {
							className: "size-5",
							strokeWidth: 1.5
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
					className: "sr-only",
					children: "مسیرهای سایت آتلیه"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					className: "mt-10 grid grid-cols-2 gap-x-6 gap-y-3 overflow-y-auto text-sm",
					children: departments.map((department) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/shop",
						search: {
							cat: department.id,
							sort: "fresh",
							q: ""
						},
						children: department.label
					}, department.id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8 flex flex-col gap-2 border-t border-line pt-6 text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/atelier",
							children: "درباره"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/journal",
							children: "ژورنال"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/contact",
							children: "تماس"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/wishlist",
							children: "علاقه‌مندی"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/orders",
							children: "سفارش‌ها"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-auto pt-8 font-display text-xs tracking-brand text-muted",
					children: "LUNORA"
				})
			]
		})] })
	});
}
function SiteFooter() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
		className: "bg-ink text-paper",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-12 md:px-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "md:col-span-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-display text-4xl tracking-brand",
					children: "LUNORA"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 max-w-sm text-sm leading-relaxed text-paper/75",
					children: "فروشگاه بدون سقف دسته. از پوشاک تا خانه و دیجیتال، با ارسال به سراسر ایران."
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-2 gap-8 text-sm md:col-span-7 md:grid-cols-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs tracking-brand text-paper/50",
								children: "فروشگاه"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/shop",
								search: SHOP_ALL,
								className: "hover:text-white",
								children: "همهٔ کالاها"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/wishlist",
								className: "hover:text-brass",
								children: "علاقه‌مندی"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/orders",
								className: "hover:text-brass",
								children: "سفارش‌ها"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs tracking-brand text-paper/50",
								children: "Lunora"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/atelier",
								className: "hover:text-white",
								children: "درباره"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/journal",
								className: "hover:text-brass",
								children: "ژورنال"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/contact",
								className: "hover:text-white",
								children: "تماس"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "col-span-2 flex flex-col gap-3 md:col-span-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs tracking-brand text-paper/50",
								children: "ارتباط"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								className: "hover:text-white",
								href: whatsappLink("سلام Lunora،"),
								target: "_blank",
								rel: "noreferrer",
								children: "واتساپ"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								className: "hover:text-brass",
								href: `mailto:${ATELIER.email}`,
								children: ATELIER.email
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-paper/75",
								children: ATELIER.phoneDisplay
							})
						]
					})
				]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "border-t border-paper/15 px-5 py-5 text-xs text-paper/55 md:px-8",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto flex max-w-7xl flex-col gap-2 md:flex-row md:items-center md:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Lunora · تهران · زمان هر کالا، قبل از خرید نوشته شده است." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-display tracking-brand",
					children: "LUNORA"
				})]
			})
		})]
	});
}
var styles_default = "/assets/styles-DXEX0yiN.css";
var Route$10 = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "Lunora — فروشگاه" },
			{
				name: "description",
				content: "Lunora فروشگاهی برای همهٔ دسته‌ها. پوشاک، خانه، دیجیتال و بقیه. ارسال از تهران یا مبدأ، پرداخت در محل."
			},
			{
				name: "theme-color",
				content: "#f4f5f7"
			}
		],
		links: [
			{
				rel: "icon",
				type: "image/svg+xml",
				href: "/favicon.svg"
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600&family=Vazirmatn:wght@300;400;500;600&display=swap"
			},
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "manifest",
				href: "/__grok/manifest.webmanifest"
			},
			{
				rel: "apple-touch-icon",
				href: "/__grok/icon-180.png"
			}
		]
	}),
	component: () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "fa",
		dir: "rtl",
		suppressHydrationWarning: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", {
			className: "overflow-x-clip",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PreviewHostBridge, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteChrome, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}) }) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})
			]
		})]
	})
});
var $$splitComponentImporter$9 = () => import("./routes-BUHSRnph.mjs");
var Route$9 = createFileRoute("/")({
	head: () => ({ meta: [{ title: "Lunora — فروشگاه" }, {
		name: "description",
		content: "Lunora، فروشگاه بدون محدودیت دسته. پوشاک، خانه، دیجیتال و بقیه."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$9, "component")
});
var $$splitComponentImporter$8 = () => import("./atelier-BTVrFmqh.mjs");
var Route$8 = createFileRoute("/atelier")({
	head: () => ({ meta: [{ title: "درباره — Lunora" }, {
		name: "description",
		content: "Lunora فروشگاهی برای همهٔ دسته‌ها، مستقر در تهران."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
var $$splitComponentImporter$7 = () => import("./cart-P2TmJ_fY.mjs");
var Route$7 = createFileRoute("/cart")({
	head: () => ({ meta: [{ title: "سبد — Lunora" }] }),
	component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
var $$splitComponentImporter$6 = () => import("./checkout-t9raOykZ.mjs");
var Route$6 = createFileRoute("/checkout")({
	head: () => ({ meta: [{ title: "تسویه — Lunora" }] }),
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
var $$splitComponentImporter$5 = () => import("./contact-B5auwR0S.mjs");
var Route$5 = createFileRoute("/contact")({
	head: () => ({ meta: [{ title: "تماس — Lunora" }] }),
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
var $$splitComponentImporter$4 = () => import("./journal-BNlMG0no.mjs");
var Route$4 = createFileRoute("/journal")({
	head: () => ({ meta: [{ title: "ژورنال — Lunora" }, {
		name: "description",
		content: "یادداشت Lunora دربارهٔ دسته‌ها و رسیدن کالا."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
var $$splitComponentImporter$3 = () => import("./orders-CXHOys2L.mjs");
var Route$3 = createFileRoute("/orders")({
	head: () => ({ meta: [{ title: "سفارش‌ها — Lunora" }] }),
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var $$splitComponentImporter$2 = () => import("./shop-CNWV55_U.mjs");
var cats = ["all", ...departments.map((item) => item.id)];
var sorts = [
	"fresh",
	"price-asc",
	"price-desc"
];
var Route$2 = createFileRoute("/shop")({
	validateSearch: (search) => {
		return {
			cat: cats.includes(search.cat) ? search.cat : "all",
			sort: sorts.includes(search.sort) ? search.sort : "fresh",
			q: typeof search.q === "string" ? search.q : ""
		};
	},
	head: () => ({ meta: [{ title: "فروشگاه — Lunora" }, {
		name: "description",
		content: "همهٔ دسته‌های Lunora."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("./wishlist-BxoIUPtK.mjs");
var Route$1 = createFileRoute("/wishlist")({
	head: () => ({ meta: [{ title: "علاقه‌مندی — Lunora" }] }),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("./product._slug-C_00XuIQ.mjs");
var Route = createFileRoute("/product/$slug")({
	head: ({ params }) => {
		const product = getProduct(params.slug);
		return { meta: [{ title: product ? `${product.name} — Lunora` : "Lunora" }, {
			name: "description",
			content: product?.blurb ?? "قطعهٔ Lunora"
		}] };
	},
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var rootRouteChildren = {
	IndexRoute: Route$9.update({
		id: "/",
		path: "/",
		getParentRoute: () => Route$10
	}),
	AtelierRoute: Route$8.update({
		id: "/atelier",
		path: "/atelier",
		getParentRoute: () => Route$10
	}),
	CartRoute: Route$7.update({
		id: "/cart",
		path: "/cart",
		getParentRoute: () => Route$10
	}),
	CheckoutRoute: Route$6.update({
		id: "/checkout",
		path: "/checkout",
		getParentRoute: () => Route$10
	}),
	ContactRoute: Route$5.update({
		id: "/contact",
		path: "/contact",
		getParentRoute: () => Route$10
	}),
	JournalRoute: Route$4.update({
		id: "/journal",
		path: "/journal",
		getParentRoute: () => Route$10
	}),
	OrdersRoute: Route$3.update({
		id: "/orders",
		path: "/orders",
		getParentRoute: () => Route$10
	}),
	ShopRoute: Route$2.update({
		id: "/shop",
		path: "/shop",
		getParentRoute: () => Route$10
	}),
	WishlistRoute: Route$1.update({
		id: "/wishlist",
		path: "/wishlist",
		getParentRoute: () => Route$10
	}),
	ProductSlugRoute: Route.update({
		id: "/product/$slug",
		path: "/product/$slug",
		getParentRoute: () => Route$10
	})
};
var routeTree = Route$10._addFileChildren(rootRouteChildren)._addFileTypes();
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
function NotFound() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto flex min-h-screen max-w-xl flex-col items-center justify-center px-6 text-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs tracking-brand text-muted",
				children: "۴۰۴"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-3 font-display text-4xl tracking-tight",
				children: "این صفحه نیست"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/",
				className: "mt-8 text-sm underline underline-offset-4",
				children: "بازگشت به خانه"
			})
		]
	});
}
function getRouter() {
	return createRouter({
		routeTree,
		rewrite: previewPathRewrite(),
		defaultErrorComponent: AppErrorComponent,
		defaultNotFoundComponent: NotFound,
		scrollRestoration: true
	});
}
export { SHOP_ALL as C, whatsappLink as E, PROVINCES as S, shippingFee as T, getProduct as _, cartSubtotal as a, relatedTo as b, btnLine as c, normalizePhone as d, normalizePostal as f, departments as g, categoryLabel as h, CartLines as i, fieldClass as l, campaign as m, Route as n, useShop as o, toman as p, Route$2 as r, btnInk as s, router_exports as t, formatWhen as u, leadLabel as v, isLocalProvince as w, ATELIER as x, products as y };
