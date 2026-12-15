"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  GraduationCap,
  Lock,
  MapPin,
  School as SchoolIcon,
  ShieldCheck,
  Sparkles,
  FileBarChart2,
  Award,
} from "lucide-react";
import { SCHOOLS, COLLEGES, WHATSAPP_URL } from "@/data/content";
import { School } from "@/types";

type BrandTab = "all" | "schools" | "colleges";

// Distinct starting offsets so each logo flies in from a different direction and locks into place
const FLY_IN_ORIGINS = [
  { x: -120, y: -70, rotate: -10, scale: 0.75 },
  { x: 0, y: -110, rotate: 6, scale: 0.7 },
  { x: 120, y: -70, rotate: 10, scale: 0.75 },
  { x: -140, y: 40, rotate: -8, scale: 0.72 },
  { x: 140, y: 40, rotate: 8, scale: 0.72 },
  { x: -90, y: 110, rotate: -6, scale: 0.75 },
  { x: 90, y: 110, rotate: 6, scale: 0.75 },
];

const TRUST_PILLARS = [
  {
    icon: ShieldCheck,
    title: "Leadership-Verified Publishing",
    desc: "Every reel, poster, and admission ad is reviewed and approved by your school or college leadership before it goes live.",
  },
  {
    icon: Lock,
    title: "100% Isolated Brand Assets",
    desc: "Your institution owns its ad accounts, domain, analytics, and creative library. Zero shared assets or cross-client mixing.",
  },
  {
    icon: Award,
    title: "Education-Only Focus",
    desc: "We work exclusively with schools and colleges—understanding admission cycles, parent psychology, and campus culture.",
  },
  {
    icon: FileBarChart2,
    title: "Clear Admission Reporting",
    desc: "Transparent monthly and campaign reports tracking inquiries, ad spend, reach, and website conversions.",
  },
];

export function BrandsShowcaseClient() {
  const [activeTab, setActiveTab] = useState<BrandTab>("all");

  const allBrands: (School & { category: "School" | "College" })[] = [
    ...SCHOOLS.map((s) => ({ ...s, category: "School" as const })),
    ...COLLEGES.map((c) => ({ ...c, category: "College" as const })),
  ];

  const filteredBrands = allBrands.filter((item) => {
    if (activeTab === "schools") return item.category === "School";
    if (activeTab === "colleges") return item.category === "College";
    return true;
  });

  return (
    <div className="flex flex-col w-full bg-black text-white overflow-x-clip">
      {/* 1. Hero + Animated Logo Lock-In Wall */}
      <section className="relative w-full pt-14 sm:pt-24 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8 border-b border-white/[0.08] blueprint-canvas">
        <div className="absolute inset-0 blueprint-lines pointer-events-none" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[900px] h-[360px] bg-gradient-to-b from-blue-500/[0.08] via-white/[0.02] to-transparent rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-6xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-3 mb-6"
          >
            <span className="h-px w-6 bg-white/25" />
            <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-zinc-400">
              Verified Institutional Partners &bull; Schools &amp; Colleges
            </span>
            <span className="h-px w-6 bg-white/25" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="font-heading text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.1] max-w-4xl mx-auto"
          >
            Trusted by Leading{" "}
            <span className="font-serif italic font-normal text-slate-300">
              Educational Brands.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="mt-4 sm:mt-6 text-sm sm:text-lg text-[#a1a1aa] max-w-2xl mx-auto leading-relaxed"
          >
            From K-12 schools to autonomous engineering colleges, our partner institutions rely on us for consistent digital presence, admission campaigns, and brand growth.
          </motion.p>

          {/* Animated Brand Logo Lock-In Grid */}
          <div className="mt-12 sm:mt-16">
            <div className="flex items-center justify-center gap-3 mb-6">
              <span className="font-mono text-[10.5px] sm:text-xs uppercase tracking-[0.2em] text-zinc-500">
                01 / {allBrands.length} Active Partner Brands
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {allBrands.map((brand, idx) => {
                const origin = FLY_IN_ORIGINS[idx % FLY_IN_ORIGINS.length];
                return (
                  <motion.a
                    key={brand.slug}
                    href={brand.website || "#brand-portfolios"}
                    target={brand.website ? "_blank" : undefined}
                    rel={brand.website ? "noopener noreferrer" : undefined}
                    initial={{
                      opacity: 0,
                      x: origin.x,
                      y: origin.y,
                      rotate: origin.rotate,
                      scale: origin.scale,
                    }}
                    animate={{
                      opacity: 1,
                      x: 0,
                      y: 0,
                      rotate: 0,
                      scale: 1,
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 170,
                      damping: 20,
                      mass: 0.9,
                      delay: 0.18 + idx * 0.08,
                    }}
                    whileHover={{ y: -4 }}
                    className="group relative rounded-2xl bg-[#121215] border border-white/[0.1] hover:border-blue-400/50 p-4 flex flex-col justify-between gap-3.5 shadow-[0_12px_35px_rgba(0,0,0,0.65)] transition-colors text-left"
                  >
                    {/* White Logo Box */}
                    <div className="relative h-24 w-full rounded-xl bg-white flex items-center justify-center p-4 overflow-hidden">
                      {brand.logo ? (
                        <Image
                          src={brand.logo}
                          alt={brand.name}
                          width={180}
                          height={64}
                          className="max-h-16 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                        />
                      ) : (
                        <span className="font-heading font-bold text-black text-sm text-center">
                          {brand.name}
                        </span>
                      )}
                    </div>

                    {/* Brand Meta */}
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="font-heading text-sm font-bold text-white truncate group-hover:text-blue-200 transition-colors">
                          {brand.name}
                        </div>
                        {brand.location && (
                          <div className="font-mono text-[10.5px] text-[#71717a] flex items-center gap-1 mt-0.5 truncate">
                            <MapPin className="w-2.5 h-2.5 text-[#3b82f6] shrink-0" />
                            <span className="truncate">{brand.location}</span>
                          </div>
                        )}
                      </div>
                      <span className="shrink-0 font-mono text-[9.5px] px-2 py-0.5 rounded-full bg-blue-500/15 border border-blue-400/30 text-blue-200 uppercase tracking-wider">
                        {brand.category}
                      </span>
                    </div>

                    {/* Locked-In Verified Footer */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.55 + idx * 0.08, duration: 0.35 }}
                      className="pt-2.5 border-t border-white/[0.06] flex items-center justify-between text-[11px] font-mono text-[#94a3b8]"
                    >
                      <span className="flex items-center gap-1.5 text-emerald-400">
                        <CheckCircle2 className="w-3 h-3" />
                        <span>Active Partner</span>
                      </span>
                      {brand.website && (
                        <span className="flex items-center gap-1 group-hover:text-white transition-colors">
                          <span>Visit</span>
                          <ExternalLink className="w-3 h-3" />
                        </span>
                      )}
                    </motion.div>
                  </motion.a>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Why Clients Trust Us With Their Institution */}
      <section className="w-full bg-[#09090b] py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-white/[0.08]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#3b82f6] block mb-2.5">
              Built for Institutional Confidence
            </span>
            <h2 className="font-heading text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              Why School &amp; College Leaders Trust Us.
            </h2>
            <p className="mt-3 text-xs sm:text-base text-[#a1a1aa]">
              Handing over your institution&apos;s public voice requires discipline, accountability, and zero guesswork.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {TRUST_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl bg-[#141416] border border-white/[0.08] p-6 flex flex-col gap-3 hover:border-white/[0.2] transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-400/20 flex items-center justify-center text-[#3b82f6]">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-heading text-base font-bold text-white">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#a1a1aa] leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Full Campus & Scope Breakdown */}
      <section id="brand-portfolios" className="w-full bg-black py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-white/[0.08]">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="font-heading text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                Campus &amp; Portfolio Directory
              </h2>
              <p className="mt-2 text-xs sm:text-base text-[#a1a1aa]">
                Explore the schools and colleges we partner with across Hyderabad and Telangana.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {(
                [
                  { id: "all", label: "All Brands", count: allBrands.length },
                  { id: "schools", label: "Schools", count: SCHOOLS.length },
                  { id: "colleges", label: "Colleges", count: COLLEGES.length },
                ] as const
              ).map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-3.5 py-2 rounded-xl font-mono text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer border ${
                      isActive
                        ? "bg-white text-black border-white"
                        : "bg-white/[0.03] text-[#a1a1aa] border-white/[0.08] hover:text-white"
                    }`}
                  >
                    {tab.id === "schools" && <SchoolIcon className="w-3.5 h-3.5" />}
                    {tab.id === "colleges" && <GraduationCap className="w-3.5 h-3.5" />}
                    {tab.id === "all" && <Sparkles className="w-3.5 h-3.5" />}
                    <span>{tab.label}</span>
                    <span className="opacity-70">({tab.count})</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredBrands.map((item) => (
              <div
                key={`${item.category}-${item.slug}`}
                className="rounded-2xl bg-[#141416] border border-white/[0.08] hover:border-white/[0.22] overflow-hidden flex flex-col justify-between group transition-all"
              >
                <div>
                  <div className={`relative h-48 w-full overflow-hidden ${item.isLogo ? "bg-white" : "bg-zinc-900"}`}>
                    <Image
                      src={item.image || "/cmr-school-kompally.jpg"}
                      alt={item.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className={
                        item.isLogo
                          ? "object-contain p-5 transition-transform duration-500 group-hover:scale-105"
                          : "object-cover transition-transform duration-500 group-hover:scale-105"
                      }
                    />
                    {!item.isLogo && (
                      <div className="absolute inset-0 bg-gradient-to-t from-[#141416] via-transparent to-black/20 pointer-events-none" />
                    )}
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                      {item.location && (
                        <span className="font-mono text-[10px] px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-md border border-white/10 text-white flex items-center gap-1">
                          <MapPin className="w-2.5 h-2.5 text-[#3b82f6]" />
                          <span>{item.location.split(",")[0]}</span>
                        </span>
                      )}
                      <span className="font-mono text-[10px] px-2.5 py-1 rounded-full bg-blue-500/20 backdrop-blur-md border border-blue-400/30 text-blue-200 uppercase font-semibold">
                        {item.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-5">
                    <h3 className="font-heading text-lg font-bold text-white mb-1">
                      {item.name}
                    </h3>
                    {item.curriculum && (
                      <p className="font-mono text-[11px] text-[#94a3b8] mb-3">
                        {item.curriculum}
                      </p>
                    )}
                    {item.scope.length > 0 && (
                      <ul className="mt-3 pt-3 border-t border-white/[0.06] space-y-1.5 text-xs text-[#a1a1aa]">
                        {item.scope.slice(0, 3).map((s) => (
                          <li key={s} className="flex items-center gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-white shrink-0" />
                            <span>{s}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>

                <div className="p-4 px-5 border-t border-white/[0.06] bg-[#0d0d0f] flex items-center justify-between">
                  {item.website ? (
                    <a
                      href={item.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-xs text-[#94a3b8] hover:text-white flex items-center gap-1.5 transition-colors"
                    >
                      <span>Visit Official Site</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  ) : (
                    <span className="font-mono text-xs text-[#71717a]">Partner Brand</span>
                  )}
                  <Link
                    href="/#contact"
                    className="font-mono text-xs font-semibold text-white hover:text-blue-300 flex items-center gap-1 transition-colors"
                  >
                    <span>Start Project</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Closing Project Confidence CTA */}
      <section className="w-full bg-[#09090b] py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto rounded-3xl bg-[#141416] border border-white/[0.1] p-8 sm:p-12 text-center shadow-2xl">
          <h2 className="font-heading text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            Ready to Put Your Institution in Good Hands?
          </h2>
          <p className="mt-3 text-xs sm:text-base text-[#a1a1aa] max-w-xl mx-auto leading-relaxed">
            Book a free 20-minute strategy call with our team. We&apos;ll review your current digital presence and share a clear plan for your school or college.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/#contact"
              className="w-full sm:w-auto h-12 px-7 rounded-xl bg-white hover:bg-zinc-200 text-black font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all"
            >
              <span>Book Free Strategy Call</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={`${WHATSAPP_URL}?text=Hello%20Pii%20Digital%20Media%2C%20we%20visited%20your%20brands%20page%20and%20would%20like%20to%20discuss%20a%20project.`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto h-12 px-7 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.12] text-white font-medium text-xs sm:text-sm flex items-center justify-center gap-2 transition-all"
            >
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
