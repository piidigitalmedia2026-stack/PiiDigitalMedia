import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { getMetadata, generateBreadcrumbSchema } from "@/lib/seo";
import { ArrowRight } from "lucide-react";
import { RevealSection } from "@/components/Motion";

export const metadata: Metadata = getMetadata({
  title: "About Us",
  description:
    "About Pii Digital Media, a brand that manages digital marketing for schools and colleges.",
  path: "/about",
  keywords: [
    "education marketing agency about",
    "school digital marketing specialists",
    "education branding agency",
  ],
});

const PRINCIPLES = [
  {
    step: "01",
    title: "No Invented Claims",
    desc: "We never promise guaranteed admissions or publish statistics or testimonials a school has not confirmed.",
  },
  {
    step: "02",
    title: "Checked Before Publishing",
    desc: "School names, dates, curriculum, and admission details are approved with leadership before going live.",
  },
  {
    step: "03",
    title: "Each School Kept Separate",
    desc: "Every institution gets its own dedicated content, campaigns, creative assets, and private reports.",
  },
  {
    step: "04",
    title: "Consistent Branding",
    desc: "Each school keeps one clear look and voice across social media, its website, and ad campaigns.",
  },
];

export default function AboutPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: "https://piidigitalmedia.com" },
    { name: "About Us", url: "https://piidigitalmedia.com/about" },
  ]);

  return (
    <div className="flex flex-col gap-16 sm:gap-24 pt-28 sm:pt-36 pb-24 bg-[#000000] text-white overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Hero Header */}
      <RevealSection className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full text-center">
        <div className="max-w-3xl mx-auto space-y-5">
          <h1 className="font-heading text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight">
            Digital Marketing &amp; Presence for{" "}
            <span className="font-serif italic font-normal text-slate-300">
              Schools.
            </span>
          </h1>

          <p className="text-base sm:text-lg text-zinc-400 leading-relaxed">
            Pii Digital Media manages digital marketing and online presence for
            schools and colleges—helping great institutions show parents what
            campus life is really like.
          </p>
        </div>
      </RevealSection>

      {/* Origin Story */}
      <RevealSection className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="bg-[#0b0b0e] p-7 sm:p-12 rounded-3xl border border-white/[0.08] shadow-2xl space-y-5">
          <span className="font-mono text-xs uppercase tracking-widest text-blue-400">
            What We Do
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Built Exclusively Around Education
          </h2>
          <div className="space-y-4 text-zinc-300 text-sm sm:text-base leading-relaxed">
            <p>
              We partner with prominent schools and colleges across Hyderabad
              and Telangana—including CMR School (Kompally &amp; Kundanpally),
              Malla Reddy School (Medchal), Wellspire International School, CMR
              Orchids School, CMR Engineering College, and CMR Technical Campus.
            </p>
            <p>
              Depending on what each institution needs, our work covers modern
              school websites, social media management, reels and promotional
              videos, admission campaigns, Google &amp; Meta Ads, and local SEO.
            </p>
          </div>
        </div>
      </RevealSection>

      {/* 4 Pillars */}
      <RevealSection className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 border-y border-white/[0.08] bg-[#060608]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              How We Work
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base">
              The principles we apply to every school and college we serve.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PRINCIPLES.map((item) => (
              <div
                key={item.step}
                className="bg-[#0b0b0e] p-7 rounded-3xl border border-white/[0.08] space-y-3"
              >
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-400/20 text-blue-400 flex items-center justify-center font-mono text-xs font-bold">
                  {item.step}
                </div>
                <h3 className="font-heading text-lg font-bold text-white">
                  {item.title}
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </RevealSection>

      {/* CTA Footer Band */}
      <RevealSection className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center">
        <div className="bg-[#0b0b0e] text-white rounded-3xl p-8 sm:p-12 border border-white/[0.08] space-y-4 shadow-2xl">
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold tracking-tight">
            Want to Talk About Your Institution?
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base max-w-xl mx-auto">
            Tell us about your school or college and what you need help with.
          </p>
          <div className="pt-2">
            <Link
              href="/#contact"
              className="px-6 py-3.5 rounded-full bg-white hover:bg-zinc-200 text-black font-semibold text-sm inline-flex items-center gap-2 transition-all"
            >
              <span>Contact Us</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </RevealSection>
    </div>
  );
}
