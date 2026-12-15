import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { INSIGHTS_ARTICLES } from "@/data/content";
import { getMetadata } from "@/lib/seo";
import { ArrowLeft, ArrowRight, CheckCircle2, Clock } from "lucide-react";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return INSIGHTS_ARTICLES.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = INSIGHTS_ARTICLES.find((a) => a.slug === slug);
  if (!article) return {};

  return getMetadata({
    title: article.title,
    description: article.excerpt,
    path: `/blogs/${article.slug}`,
    keywords: article.tags,
  });
}

export default async function BlogDetailPage({ params }: Props) {
  const { slug } = await params;
  const article = INSIGHTS_ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

  return (
    <article className="bg-[#000000] text-white pt-28 sm:pt-36 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <Link
          href="/blogs"
          className="inline-flex items-center gap-2 font-mono text-xs text-zinc-400 hover:text-white transition-colors mb-8"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to All Blogs</span>
        </Link>

        <div className="flex flex-wrap items-center gap-3 mb-4">
          <span className="font-mono text-xs px-3 py-1 rounded-full bg-blue-500/10 border border-blue-400/20 text-blue-300 uppercase tracking-wider">
            {article.category}
          </span>
          <span className="font-mono text-xs text-zinc-400 inline-flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5" />
            {article.readTime}
          </span>
        </div>

        <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
          {article.title}
        </h1>

        <p className="mt-5 text-base sm:text-lg text-zinc-300 leading-relaxed">
          {article.excerpt}
        </p>

        {/* Key Takeaways */}
        <div className="mt-8 p-6 sm:p-7 rounded-3xl bg-[#0b0b0e] border border-white/[0.08]">
          <h2 className="font-mono text-xs uppercase tracking-wider text-blue-400 mb-4">
            Key Takeaways
          </h2>
          <ul className="space-y-3">
            {article.keyTakeaways.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm sm:text-base text-zinc-200"
              >
                <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-1" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Article Sections */}
        <div className="mt-10 space-y-8">
          {article.contentSections.map((sec) => (
            <section key={sec.heading} className="space-y-3">
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-white">
                {sec.heading}
              </h2>
              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                {sec.body}
              </p>
            </section>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 p-7 sm:p-9 rounded-3xl bg-[#0b0b0e] border border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div>
            <h3 className="font-heading text-lg sm:text-xl font-bold text-white">
              Need help implementing this for your school?
            </h3>
            <p className="text-sm text-zinc-400 mt-1">
              Book a free strategy consultation with our team.
            </p>
          </div>
          <Link
            href="/#contact"
            className="px-6 py-3 rounded-full bg-white hover:bg-zinc-200 text-black font-semibold text-sm inline-flex items-center gap-2 shrink-0 transition-colors w-fit"
          >
            <span>Book Free Call</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}
