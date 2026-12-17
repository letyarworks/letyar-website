import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPosts } from "@/lib/blog";

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const post = blogPosts.find((item) => item.slug === params.slug);
  return post ? { title: `${post.title} | Letyar Labs`, description: post.excerpt } : { title: "Article | Letyar Labs" };
}

export default function BlogArticlePage({ params }: Props) {
  const post = blogPosts.find((item) => item.slug === params.slug);
  if (!post) notFound();

  return (
    <article className="min-h-screen bg-ink text-paper">
      <header className="border-b border-white/10">
        <div className="mx-auto max-w-3xl px-6 py-20">
          <Link href="/blog" className="font-mono text-xs text-cyan hover:text-paper">← All articles</Link>
          <p className="mt-10 font-mono text-xs uppercase tracking-widest text-gold">{post.category} / {post.readTime}</p>
          <h1 className="mt-5 font-display text-4xl font-semibold leading-tight md:text-5xl">{post.title}</h1>
          <p className="mt-5 font-body text-mist">{post.excerpt}</p>
        </div>
      </header>
      <div className="mx-auto max-w-3xl px-6 py-14">
        <div className="space-y-6 font-body text-base leading-8 text-mist">
          {post.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
        </div>
        <div className="mt-14 border-t border-white/10 pt-7">
          <Link href="/contact" className="font-mono text-sm text-gold hover:text-paper">Have a project in mind? Contact Letyar →</Link>
        </div>
      </div>
    </article>
  );
}
