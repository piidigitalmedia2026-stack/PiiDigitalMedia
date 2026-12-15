import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { getMetadata, generateBreadcrumbSchema } from "@/lib/seo";
import { INSIGHTS_ARTICLES } from "@/data/content";
import { ArrowRight, Clock } from "lucide-react";
import { RevealSection } from "@/components/Motion";

export const metadata: Metadata = getMetadata({
  title: "Blogs & Guides for Schools & Colleges",
  description:
    "Practical blogs and playbooks on school admissions marketing, campus reels, local SEO, and building parent trust.",
  path: "/blogs",
  keywords: [
    "school digital marketing blog",
    "education marketing insights",
    "school admission strategy blog",
  ],
});

export default function BlogsPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: "https://piidigitalmedia.com" },
    { name: "Blogs", url: "https://piidigitalmedia.com/blogs" },
  ]);

  return (
    <div className="flex flex-col gap-14 sm:gap-20 pt-10 sm:pt-16 pb-24 bg-[#000000] text-white overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Header */}
      <RevealSection className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full text-center">
        <div className="max-w-3xl mx-auto space-y-4">
          <h1 className="font-heading text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight">
            Blogs for School{" "}
            <span className="font-serif italic font-normal text-slate-300">
              Leaders.
            </span>
          </h1>
          <p className="text-base sm:text-lg text-zinc-400 leading-relaxed">
            Practical playbooks on parent psychology, admission campaigns,
            campus reels, and local search visibility.
          </p>
        </div>
      </RevealSection>

      {/* Blogs Grid */}
      <RevealSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {INSIGHTS_ARTICLES.map((post) => (
            <Link
              key={post.slug}
              href={`/blogs/${post.slug}`}
              className="group rounded-3xl bg-[#0b0b0e] border border-white/[0.08] hover:border-white/[0.24] p-7 flex flex-col justify-between gap-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_48px_rgba(0,0,0,0.65)]"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="font-mono text-[11px] px-3 py-1 rounded-full bg-blue-500/10 border border-blue-400/20 text-blue-300 uppercase tracking-wider">
                    {post.category}
                  </span>
                  <span className="font-mono text-xs text-zinc-500 inline-flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    {post.readTime}
                  </span>
                </div>

                <h2 className="font-heading text-xl font-bold text-white group-hover:text-blue-200 transition-colors leading-snug">
                  {post.title}
                </h2>

                <p className="mt-3 text-sm text-zinc-400 leading-relaxed line-clamp-3">
                  {post.excerpt}
                </p>
              </div>

              <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between">
                <span className="font-mono text-xs text-zinc-500">
                  {post.keyTakeaways.length} Key Takeaways
                </span>
                <span className="font-mono text-xs font-semibold text-white inline-flex items-center gap-1.5">
                  <span>Read Article</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </RevealSection>
    </div>
  );
}
