import type { Metadata } from "next";
import Link from "next/link";
import { blogPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Journal | Letyar Labs",
  description: "Notes on web development, software, product building and digital business in Myanmar.",
};

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-ink text-paper">
      <header className="border-b border-white/10">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <p className="font-mono text-xs uppercase tracking-[.25em] text-gold">Letyar Labs / Journal</p>
          <h1 className="mt-5 font-display text-5xl font-semibold md:text-6xl">Ideas into <span className="text-gold">practice.</span></h1>
          <p className="mt-5 max-w-xl font-body leading-7 text-mist">Practical notes on building websites, software and digital products for real people and businesses.</p>
        </div>
      </header>
      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-5 md:grid-cols-2">
          {blogPosts.map((post) => (
            <article key={post.slug} className="border border-white/10 bg-navy/50 p-7 transition hover:border-gold/50">
              <div className="flex items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-wider text-gold">
                <span>{post.category}</span><span className="text-slate">{post.readTime}</span>
              </div>
              <h2 className="mt-5 font-display text-2xl font-semibold">{post.title}</h2>
              <p className="mt-3 font-body text-sm leading-7 text-mist">{post.excerpt}</p>
              <Link href={`/blog/${post.slug}`} className="mt-7 inline-block font-mono text-xs text-cyan hover:text-paper">Read article →</Link>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
