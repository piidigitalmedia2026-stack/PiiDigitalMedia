import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Metadata } from "next";
import { getMetadata, generateBreadcrumbSchema } from "@/lib/seo";
import { SCHOOLS, COLLEGES } from "@/data/content";
import { School } from "@/types";
import { Sparkles, ArrowRight, CheckCircle2, MapPin, ExternalLink, GraduationCap, School as SchoolIcon } from "lucide-react";
import { RevealSection } from "@/components/Motion";

export const metadata: Metadata = getMetadata({
  title: "Our Brands | Schools & Colleges We Work With",
  description: "The partner schools and colleges whose digital marketing Pii Digital Media currently manages.",
  path: "/work",
  keywords: ["school digital marketing", "college digital marketing", "school social media management", "admission campaigns"]
});

function BrandCard({ item, category }: { item: School; category: "School" | "College" }) {
  return (
    <div className="bg-[#121820] rounded-3xl overflow-hidden border border-white/[0.08] shadow-xl hover:shadow-2xl hover:border-[#82A386]/50 transition-all flex flex-col">
      {item.image && (
        <div className={`relative h-48 sm:h-56 w-full overflow-hidden border-b border-white/[0.08] ${item.isLogo ? "bg-white" : "bg-slate-900"}`}>
          <Image
            src={item.image}
            alt={item.name}
            fill
            className={
              item.isLogo
                ? "object-contain p-6 transition-transform duration-500 hover:scale-105"
                : "object-cover transition-transform duration-500 hover:scale-105"
            }
            sizes="(max-width: 768px) 100vw, 50vw"
          />
          {!item.isLogo && (
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent pointer-events-none" />
          )}
          <div className="absolute top-3 right-4 bg-blue-500/20 border border-blue-400/30 backdrop-blur-md px-3 py-1 rounded-full text-[11px] font-semibold text-blue-200 uppercase tracking-wider">
            {category}
          </div>
          {item.location && (
            <div className="absolute bottom-3 left-4 bg-[#0B0F14]/90 border border-white/20 backdrop-blur-md px-3 py-1 rounded-full text-[11px] font-semibold text-white flex items-center gap-1.5 shadow-sm">
              <MapPin className="w-3 h-3 text-[#82A386]" />
              <span>{item.location}</span>
            </div>
          )}
        </div>
      )}

      <div className="p-7 sm:p-9 flex flex-col gap-5 flex-1">
        <div className="space-y-2">
          <h3 className="text-xl sm:text-2xl font-bold text-white">
            {item.website ? (
              <a
                href={item.website}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#82A386] transition-colors"
              >
                {item.name}
              </a>
            ) : (
              item.name
            )}
          </h3>

          <div className="flex flex-wrap items-center gap-2">
            {item.location && (
              <span className="text-xs text-slate-400 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#82A386]" /> {item.location}
              </span>
            )}
            {item.curriculum && (
              <span className="text-[11px] font-bold bg-[#132E20] text-[#4ADE80] border border-[#224A32] px-2.5 py-0.5 rounded-full">
                {item.curriculum}
              </span>
            )}
          </div>
        </div>

        {item.scope.length > 0 && (
          <div className="pt-4 border-t border-white/[0.08] space-y-2">
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#82A386]">
              What we handle
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300">
              {item.scope.map((scopeItem) => (
                <li key={scopeItem} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#4ADE80] shrink-0" />
                  <span>{scopeItem}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {item.website && (
          <a
            href={item.website}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-auto text-xs font-bold text-slate-300 hover:text-white inline-flex items-center gap-1.5 transition-colors"
          >
            <span>Visit {category.toLowerCase()} website</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        )}
      </div>
    </div>
  );
}

export default function WorkIndexPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: "https://piidigitalmedia.com" },
    { name: "Our Brands", url: "https://piidigitalmedia.com/work" }
  ]);

  return (
    <div className="flex flex-col gap-20 sm:gap-28 pb-24 overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Hero */}
      <RevealSection className="pt-12 sm:pt-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full text-center">
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#132E20] border border-[#224A32] text-[#4ADE80] text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-[#82A386]" />
            <span>Our Partner Brands</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight">
            Schools &amp; Colleges We Work With.
          </h1>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            Pii Digital Media focuses on building strong digital presence for our partner brands across {SCHOOLS.length} schools{COLLEGES.length > 0 ? ` and ${COLLEGES.length} colleges` : ""}. Each institution&apos;s content, campaigns, and reports are managed separately.
          </p>
        </div>
      </RevealSection>

      {/* Schools */}
      <RevealSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full space-y-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#132E20] border border-[#224A32] flex items-center justify-center text-[#4ADE80]">
            <SchoolIcon className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">Partner Schools</h2>
            <p className="text-xs sm:text-sm text-slate-400">{SCHOOLS.length} schools under active management</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SCHOOLS.map((school) => (
            <BrandCard key={school.slug} item={school} category="School" />
          ))}
        </div>
      </RevealSection>

      {/* Colleges */}
      <RevealSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full space-y-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-400/20 flex items-center justify-center text-blue-400">
            <GraduationCap className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">Partner Colleges</h2>
            <p className="text-xs sm:text-sm text-slate-400">
              {COLLEGES.length > 0 ? `${COLLEGES.length} colleges under active management` : "Colleges portfolio ready for your list"}
            </p>
          </div>
        </div>
        {COLLEGES.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {COLLEGES.map((college) => (
              <BrandCard key={college.slug} item={college} category="College" />
            ))}
          </div>
        ) : (
          <div className="rounded-3xl bg-[#121820] border border-dashed border-white/[0.15] p-10 text-center">
            <GraduationCap className="w-8 h-8 text-blue-400 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-white mb-1">Partner Colleges Coming Soon</h3>
            <p className="text-sm text-slate-400 max-w-md mx-auto">
              Our partner colleges will be showcased here once the list is provided.
            </p>
          </div>
        )}
      </RevealSection>

      {/* Bottom CTA */}
      <RevealSection className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center">
        <div className="bg-[#121820] text-white rounded-3xl p-8 sm:p-12 border border-white/[0.08] space-y-4 shadow-2xl">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Want Us to Manage Your School&apos;s Digital Marketing?
          </h2>
          <p className="text-slate-400 text-sm max-w-xl mx-auto">
            Tell us about your school and what you need. We will get back to you to discuss the scope.
          </p>
          <div className="pt-2">
            <Link
              href="/contact"
              className="px-6 py-3.5 rounded-full bg-white hover:bg-slate-200 text-[#0B0F14] font-bold text-sm inline-flex items-center gap-2 transition-all shadow-md"
            >
              <span>Get in Touch</span>
              <ArrowRight className="w-4 h-4 text-[#0B0F14]" />
            </Link>
          </div>
        </div>
      </RevealSection>

    </div>
  );
}
