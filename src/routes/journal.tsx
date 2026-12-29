import { createFileRoute } from "@tanstack/react-router";
import { essays } from "@/data/journal";

export const Route = createFileRoute("/journal")({
  head: () => ({
    meta: [{ title: "ژورنال — Lunora" }, { name: "description", content: "یادداشت Lunora دربارهٔ دسته‌ها و رسیدن کالا." }],
  }),
  component: JournalPage,
});

function JournalPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-16 md:px-8 md:py-24">
      <p className="text-xs tracking-brand text-muted">JOURNAL</p>
      <h1 className="mt-3 font-display text-5xl">ژورنال</h1>
      <div className="mt-16 flex flex-col gap-20">
        {essays.map((essay) => (
          <article key={essay.id} id={essay.id} className="border-t border-line pt-10">
            <p className="text-xs tracking-brand text-muted">{essay.kicker}</p>
            <h2 className="mt-3 font-display text-4xl">{essay.title}</h2>
            <div className="mt-8 flex flex-col gap-5 text-sm leading-relaxed md:text-base">
              {essay.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
