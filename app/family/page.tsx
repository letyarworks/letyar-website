import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Family Website Template | Letyar Labs",
  description: "A warm, private-feeling family website for stories, photos, milestones and celebrations.",
};

const sections = [
  { number: "01", title: "Our story", text: "A place to introduce your family, share your story and keep the moments that matter." },
  { number: "02", title: "Photo memories", text: "Organize meaningful photos into albums for celebrations, trips and everyday memories." },
  { number: "03", title: "Family milestones", text: "Remember birthdays, anniversaries, reunions and important dates in one place." },
];

export default function FamilyPage() {
  return (
    <div className="min-h-screen bg-ink text-paper">
      <section className="ridge-watermark border-b border-white/10">
        <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
          <p className="font-mono text-xs uppercase tracking-[.25em] text-gold">Letyar template / family</p>
          <h1 className="mt-6 max-w-3xl font-display text-5xl font-semibold leading-tight md:text-7xl">A home for your <span className="text-gold">family story.</span></h1>
          <p className="mt-6 max-w-xl font-body text-base leading-8 text-mist">Keep your family story, photographs and milestones together in a beautiful website made to feel personal.</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="mailto:hello@letyarlabs.com?subject=Family%20Website%20Template" className="bg-cyan px-6 py-3 font-mono text-sm font-semibold text-ink hover:bg-paper">Request this template</a>
            <Link href="/contact" className="border border-white/20 px-6 py-3 font-mono text-sm text-paper hover:border-gold">Customize with Letyar</Link>
          </div>
        </div>
      </section>
      <section className="mx-auto grid max-w-6xl gap-6 px-6 py-20 md:grid-cols-3">
        {sections.map((item) => (
          <article key={item.number} className="border-t border-gold/60 pt-5">
            <p className="font-mono text-xs text-gold">{item.number} / FAMILY</p>
            <h2 className="mt-4 font-display text-2xl font-semibold">{item.title}</h2>
            <p className="mt-3 font-body text-sm leading-7 text-mist">{item.text}</p>
          </article>
        ))}
      </section>
      <section className="border-y border-white/10 bg-navy/50">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <p className="font-mono text-xs uppercase tracking-widest text-slate">Made for your memories</p>
          <h2 className="mt-3 max-w-2xl font-display text-3xl font-semibold md:text-4xl">Your people. Your moments. Your own little corner of the internet.</h2>
          <p className="mt-5 max-w-xl font-body text-sm leading-7 text-mist">This is a starter showcase. Family names, photos, albums, event details and access controls can be customized for each project before launch.</p>
        </div>
      </section>
    </div>
  );
}
