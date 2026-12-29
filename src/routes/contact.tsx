import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { ATELIER, whatsappLink } from "@/data/atelier";
import { normalizePhone } from "@/lib/format";
import { btnInk, fieldClass } from "@/lib/ui";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [{ title: "تماس — Lunora" }] }),
  component: ContactPage,
});

function ContactPage() {
  const [sent, setSent] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  function onSubmit(event: FormEvent) {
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

  return (
    <div className="mx-auto grid max-w-6xl gap-16 px-5 py-16 md:px-8 md:py-24 lg:grid-cols-2">
      <div>
        <p className="text-xs tracking-brand text-muted">CONTACT</p>
        <h1 className="mt-3 font-display text-5xl">هماهنگی</h1>
        <p className="mt-6 max-w-md text-sm leading-relaxed text-muted">
          برای بازدید، سؤال اندازه، یا پیگیری سفارش. آتلیه شلوغ نیست؛ جواب را خودمان می‌دهیم.
        </p>
        <dl className="mt-10 grid gap-5 text-sm">
          <div>
            <dt className="text-xs text-muted">آدرس</dt>
            <dd className="mt-1">{ATELIER.address}</dd>
            <dd className="text-muted">{ATELIER.hours}</dd>
          </div>
          <div>
            <dt className="text-xs text-muted">تلفن</dt>
            <dd className="mt-1">{ATELIER.phoneDisplay}</dd>
          </div>
          <div>
            <dt className="text-xs text-muted">نامه</dt>
            <dd className="mt-1">
              <a className="underline underline-offset-4" href={`mailto:${ATELIER.email}`}>
                {ATELIER.email}
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted">اینستاگرام</dt>
            <dd className="mt-1">@{ATELIER.instagram}</dd>
          </div>
        </dl>
      </div>

      {sent ? (
        <div className="border border-line bg-ivory p-8">
          <h2 className="font-display text-4xl">رسید</h2>
          <p className="mt-4 text-sm leading-relaxed text-muted">
            پیامتان این‌جا ماند. برای این‌که آتلیه واقعاً ببیندش، همان متن را در واتساپ بفرستید.
          </p>
          <a href={wa} target="_blank" rel="noreferrer" className={`${btnInk} mt-8`}>
            فرستادن در واتساپ
          </a>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="flex flex-col gap-6">
          <label>
            <span className="mb-2 block text-xs text-muted">نام</span>
            <input className={fieldClass} value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" />
          </label>
          <label>
            <span className="mb-2 block text-xs text-muted">موبایل، اگر لازم است</span>
            <input className={fieldClass} value={phone} inputMode="tel" onChange={(event) => setPhone(event.target.value)} autoComplete="tel" />
          </label>
          <label>
            <span className="mb-2 block text-xs text-muted">پیام</span>
            <textarea
              className="min-h-32 w-full border-b border-line bg-transparent py-3 text-sm outline-none focus:border-ink"
              value={message}
              onChange={(event) => setMessage(event.target.value)}
            />
          </label>
          {error ? <p className="text-xs">{error}</p> : null}
          <button type="submit" className={`${btnInk} self-start`}>
            ثبت پیام
          </button>
        </form>
      )}
    </div>
  );
}
