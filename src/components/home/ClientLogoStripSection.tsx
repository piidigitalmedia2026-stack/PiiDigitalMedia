"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ExternalLink, MapPin, CheckCircle2, GraduationCap, School as SchoolIcon, Sparkles } from "lucide-react";
import { SCHOOLS, COLLEGES } from "@/data/content";

type BrandFilter = "all" | "schools" | "colleges";

export function ClientLogoStripSection() {
  const [activeTab, setActiveTab] = useState<BrandFilter>("all");

  const institutions = [
    ...(activeTab !== "colleges" ? SCHOOLS.map((s) => ({ ...s, category: "School" as const })) : []),
    ...(activeTab !== "schools" ? COLLEGES.map((c) => ({ ...c, category: "College" as const })) : []),
  ];

  const tabs: { id: BrandFilter; label: string; count: number }[] = [
    { id: "all", label: "All Brands", count: SCHOOLS.length + COLLEGES.length },
    { id: "schools", label: "Schools", count: SCHOOLS.length },
    { id: "colleges", label: "Colleges", count: COLLEGES.length },
  ];

  return (
    <section id="our-brands" className="w-full bg-[#09090b] text-white py-14 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-white/[0.08] relative overflow-hidden">
      {/* Subtle top ambient radial lighting */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[800px] h-[250px] sm:h-[300px] bg-blue-500/[0.04] rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-[1440px] mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-6 mb-8 sm:mb-10">
          <div>
            <div className="inline-flex items-center gap-3 mb-3 sm:mb-4">
              <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-zinc-500">
                01 / Partner Brands &bull; Schools &amp; Colleges
              </span>
            </div>
            <h2 className="font-heading text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Brands Trusting Pii Digital <span className="font-serif italic font-normal text-slate-300">Media.</span>
            </h2>
            <p className="mt-2 sm:mt-3 text-xs sm:text-base text-[#a1a1aa] max-w-2xl leading-relaxed">
              Prominent schools and colleges across Hyderabad and Telangana who partner with us for admissions growth, institutional branding, and complete digital presence.
            </p>
          </div>

          <Link
            href="/brands"
            className="w-full lg:w-auto justify-center font-mono text-xs font-semibold text-[#94a3b8] hover:text-white flex items-center gap-1.5 shrink-0 px-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.08] hover:border-white/[0.2] transition-all group"
          >
            <span>Explore All Brands</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform text-white" />
          </Link>
        </div>

        {/* Filter Tabs: All Brands / Schools / Colleges */}
        <div className="flex flex-wrap items-center gap-2 mb-8 sm:mb-10">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-xl font-mono text-xs font-semibold transition-all flex items-center gap-2 cursor-pointer border ${
                  isActive
                    ? "bg-white text-black border-white shadow-[0_0_20px_rgba(255,255,255,0.2)]"
                    : "bg-white/[0.03] text-[#a1a1aa] border-white/[0.08] hover:text-white hover:border-white/[0.2]"
                }`}
              >
                {tab.id === "schools" && <SchoolIcon className="w-3.5 h-3.5" />}
                {tab.id === "colleges" && <GraduationCap className="w-3.5 h-3.5" />}
                {tab.id === "all" && <Sparkles className="w-3.5 h-3.5" />}
                <span>{tab.label}</span>
                <span
                  className={`px-1.5 py-0.5 rounded-md text-[10px] ${
                    isActive ? "bg-black/10 text-black" : "bg-white/[0.06] text-[#94a3b8]"
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Institutions Grid */}
        {institutions.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {institutions.map((item) => (
              <div
                key={`${item.category}-${item.slug}`}
                className="rounded-2xl bg-[#141416] border border-white/[0.08] hover:border-white/[0.22] hover:bg-[#1a1a1e] hover:shadow-[0_20px_40px_rgba(0,0,0,0.8)] transition-all duration-300 overflow-hidden flex flex-col justify-between group"
              >
                <div>
                  {/* Campus Image or Logo Container */}
                  <div className={`relative h-44 sm:h-48 w-full overflow-hidden ${item.isLogo ? "bg-white p-5" : "bg-zinc-900"}`}>
                    <Image
                      src={item.image || "/cmr-school-kompally.jpg"}
                      alt={item.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className={
                        item.isLogo
                          ? "object-contain p-5 transition-transform duration-700 ease-out group-hover:scale-105"
                          : "object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                      }
                    />
                    {/* Bottom fade into card background */}
                    {!item.isLogo && (
                      <div className="absolute inset-0 bg-gradient-to-t from-[#141416] via-transparent to-black/20 pointer-events-none" />
                    )}

                    {/* Floating Location & Category Badges */}
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/10 text-white font-medium flex items-center gap-1.5 shadow-lg">
                        <MapPin className="w-2.5 h-2.5 text-[#3b82f6]" />
                        <span>{(item.location || "Hyderabad").split(",")[0]}</span>
                      </span>
                      <span className="font-mono text-[10px] px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-md border border-white/15 text-zinc-200 font-medium uppercase tracking-wider">
                        {item.category}
                      </span>
                    </div>
                  </div>

                  {/* Details */}
                  <div className="p-5">
                    <h3 className="font-heading text-lg font-bold text-white mb-1 leading-snug group-hover:text-blue-200 transition-colors">
                      {item.name}
                    </h3>
                    {item.curriculum && (
                      <div className="font-mono text-[11px] text-[#94a3b8] mb-3">
                        {item.curriculum}
                      </div>
                    )}

                    {item.scope.length > 0 && (
                      <div className="mt-3 pt-3 border-t border-white/[0.06]">
                        <span className="font-mono text-[10px] uppercase tracking-wider text-[#71717a] block mb-2.5">
                          Scope of Management:
                        </span>
                        <ul className="space-y-1.5 text-xs text-[#a1a1aa]">
                          {item.scope.slice(0, 3).map((scopeItem, idx) => (
                            <li key={idx} className="flex items-center gap-2">
                              <CheckCircle2 className="w-3.5 h-3.5 text-white shrink-0" />
                              <span>{scopeItem}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="p-4 px-5 border-t border-white/[0.06] bg-[#0d0d0f] flex items-center justify-between">
                  {item.website ? (
                    <a
                      href={item.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-xs text-[#71717a] hover:text-white flex items-center gap-1 transition-colors"
                    >
                      <span>Visit {item.category}</span>
                      <ExternalLink className="w-3 h-3 text-[#71717a]" />
                    </a>
                  ) : (
                    <span className="font-mono text-xs text-[#71717a]">Partner Brand</span>
                  )}
                  <Link
                    href="/work"
                    className="font-mono text-xs font-semibold text-white hover:text-[#94a3b8] flex items-center gap-1 transition-colors"
                  >
                    <span>Details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl bg-[#141416] border border-dashed border-white/[0.15] p-8 sm:p-12 text-center">
            <GraduationCap className="w-8 h-8 text-[#3b82f6] mx-auto mb-3" />
            <h3 className="font-heading text-lg font-bold text-white mb-1">
              Partner Colleges List Coming Soon
            </h3>
            <p className="text-xs sm:text-sm text-[#a1a1aa] max-w-md mx-auto">
              Our college partner brands will appear here as soon as the list is added.
            </p>
          </div>
        )}

      </div>
    </section>
  );
}
