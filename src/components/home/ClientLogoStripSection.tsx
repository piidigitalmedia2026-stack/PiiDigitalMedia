"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ExternalLink,
  MapPin,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { SCHOOLS, COLLEGES } from "@/data/content";
import { School } from "@/types";

type BrandFilter = "all" | "schools" | "colleges";

interface InstitutionItem extends School {
  category: "School" | "College";
}

export function ClientLogoStripSection() {
  const [activeTab, setActiveTab] = useState<BrandFilter>("all");
  const [activeIndex, setActiveIndex] = useState(0);

  const institutions: InstitutionItem[] = useMemo(() => {
    const list: InstitutionItem[] = [];
    if (activeTab !== "colleges") {
      list.push(...SCHOOLS.map((s) => ({ ...s, category: "School" as const })));
    }
    if (activeTab !== "schools") {
      list.push(...COLLEGES.map((c) => ({ ...c, category: "College" as const })));
    }
    return list;
  }, [activeTab]);

  // Keep activeIndex valid when switching tabs
  const safeIndex = activeIndex < institutions.length ? activeIndex : 0;
  const current = institutions[safeIndex];

  const handleTabChange = (tab: BrandFilter) => {
    setActiveTab(tab);
    setActiveIndex(0);
  };

  // Auto-cycle every 3s continuously
  useEffect(() => {
    if (institutions.length <= 1) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % institutions.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [institutions.length, activeIndex, activeTab]);

  const goPrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + institutions.length) % institutions.length
    );
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % institutions.length);
  };

  const tabs: { id: BrandFilter; label: string; count: number }[] = [
    { id: "all", label: "All", count: SCHOOLS.length + COLLEGES.length },
    { id: "schools", label: "Schools", count: SCHOOLS.length },
    { id: "colleges", label: "Colleges", count: COLLEGES.length },
  ];

  return (
    <section
      id="our-brands"
      className="section-padding w-full bg-[#09090b] text-white border-b border-white/[0.08] relative overflow-hidden"
    >
      {/* Subtle ambient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[720px] h-[240px] bg-blue-500/[0.04] rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Clean Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-14">
          <div>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Brands Trusting Pii Digital{" "}
              <span className="font-serif italic font-normal text-slate-300">
                Media.
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Minimal Filter Pills */}
            <div
              role="tablist"
              aria-label="Filter partner brands"
              className="inline-flex items-center p-1 rounded-full bg-white/[0.04] border border-white/[0.08]"
            >
              {tabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    aria-selected={isActive}
                    type="button"
                    onClick={() => handleTabChange(tab.id)}
                    className={`relative px-3.5 py-1.5 rounded-full font-mono text-xs transition-colors cursor-pointer ${
                      isActive
                        ? "text-black font-semibold"
                        : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="brandFilterPill"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-full bg-white"
                      />
                    )}
                    <span className="relative z-10">
                      {tab.label}{" "}
                      <span className="opacity-60">({tab.count})</span>
                    </span>
                  </button>
                );
              })}
            </div>

            <Link
              href="/brands"
              className="font-mono text-xs text-zinc-300 hover:text-white flex items-center gap-1.5 px-4 py-2 rounded-full border border-white/[0.1] hover:border-white/[0.25] transition-colors group"
            >
              <span>All Brands</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>
        </div>

        {/* Minimal Split Spotlight + Selector */}
        {current && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            {/* Left: Clean Interactive Brand List */}
            <div className="lg:col-span-5 flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0 no-scrollbar">
              {institutions.map((item, idx) => {
                const isSelected = idx === safeIndex;
                const shortLocation = (item.location || "Hyderabad").split(
                  ","
                )[0];

                return (
                  <button
                    key={`${item.category}-${item.slug}`}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`relative shrink-0 lg:shrink text-left px-4 py-3.5 rounded-2xl transition-colors flex items-center gap-3.5 cursor-pointer border ${
                      isSelected
                        ? "border-white/[0.16] text-white"
                        : "border-transparent text-zinc-400 hover:text-zinc-200 hover:bg-white/[0.02]"
                    }`}
                  >
                    {isSelected && (
                      <motion.div
                        layoutId="activeBrandRow"
                        transition={{
                          type: "spring",
                          stiffness: 340,
                          damping: 30,
                        }}
                        className="absolute inset-0 rounded-2xl bg-white/[0.06] pointer-events-none"
                      />
                    )}

                    {/* Clean Logo Avatar */}
                    <div className="relative z-10 w-10 h-10 rounded-xl bg-white p-1.5 shrink-0 flex items-center justify-center shadow-sm">
                      <Image
                        src={
                          item.logo || item.image || "/cmr-school-kompally.jpg"
                        }
                        alt=""
                        width={32}
                        height={32}
                        className="object-contain w-full h-full"
                      />
                    </div>

                    {/* Minimal Name + Location */}
                    <div className="relative z-10 min-w-0 flex-1">
                      <div className="font-heading text-sm sm:text-base font-semibold truncate">
                        {item.name}
                      </div>
                      <div className="font-mono text-[11px] text-zinc-500 flex items-center gap-1.5 mt-0.5">
                        <span>{shortLocation}</span>
                        <span>&bull;</span>
                        <span>{item.category}</span>
                      </div>
                    </div>

                    <ArrowRight
                      className={`relative z-10 w-4 h-4 shrink-0 hidden lg:block transition-all ${
                        isSelected
                          ? "opacity-100 translate-x-0 text-white"
                          : "opacity-0 -translate-x-2"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Right: Spacious Animated Spotlight Card */}
            <div className="lg:col-span-7 relative rounded-3xl bg-[#111114] border border-white/[0.08] overflow-hidden flex flex-col justify-between min-h-[380px] sm:min-h-[430px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${current.category}-${current.slug}`}
                  initial={{ opacity: 0, y: 14, scale: 0.985, filter: "blur(6px)" }}
                  animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -14, scale: 0.985, filter: "blur(6px)" }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col flex-1 justify-between"
                >
                  {/* Visual Banner */}
                  <div
                    className={`relative h-56 sm:h-64 w-full overflow-hidden ${
                      current.isLogo
                        ? "bg-gradient-to-br from-[#181b22] to-[#0f0f13] flex items-center justify-center p-8"
                        : "bg-zinc-900"
                    }`}
                  >
                    {current.isLogo ? (
                      <div className="relative w-52 h-28 rounded-2xl bg-white p-4 shadow-2xl">
                        <Image
                          src={current.image || "/cmr-school-kompally.jpg"}
                          alt={current.name}
                          fill
                          sizes="240px"
                          className="object-contain p-3"
                        />
                      </div>
                    ) : (
                      <Image
                        src={current.image || "/cmr-school-kompally.jpg"}
                        alt={current.name}
                        fill
                        sizes="(max-width: 1024px) 100vw, 720px"
                        className="object-cover"
                      />
                    )}

                    {/* Top Right Prev/Next Controls */}
                    <div className="absolute top-4 right-4 flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={goPrev}
                        aria-label="Previous brand"
                        className="w-8 h-8 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-white hover:bg-black/80 flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={goNext}
                        aria-label="Next brand"
                        className="w-8 h-8 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-white hover:bg-black/80 flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Minimal Content */}
                  <div className="p-6 sm:p-8 flex flex-col justify-between gap-6 flex-1">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono text-zinc-400 mb-2">
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-blue-400" />
                          {current.location || "Hyderabad, Telangana"}
                        </span>
                        {current.curriculum && (
                          <>
                            <span>&bull;</span>
                            <span className="text-zinc-300">
                              {current.curriculum}
                            </span>
                          </>
                        )}
                      </div>

                      <h3 className="font-heading text-2xl sm:text-3xl font-bold text-white tracking-tight">
                        {current.name}
                      </h3>

                      {/* Concise 3-pill summary */}
                      {current.scope.length > 0 && (
                        <div className="flex flex-wrap gap-2 mt-4">
                          {current.scope.slice(0, 3).map((item, i) => (
                            <span
                              key={i}
                              className="px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-xs text-zinc-300"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Clean Actions */}
                    <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/[0.06]">
                      <div className="flex items-center gap-3">
                        {current.website && (
                          <a
                            href={current.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-4 py-2 rounded-full bg-white text-black font-mono text-xs font-semibold hover:bg-zinc-200 transition-colors inline-flex items-center gap-1.5"
                          >
                            <span>Visit Website</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                        <Link
                          href="/work"
                          className="px-4 py-2 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] text-white font-mono text-xs font-medium transition-colors inline-flex items-center gap-1.5"
                        >
                          <span>Our Work</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>

                      <span className="font-mono text-[11px] text-zinc-500">
                        {String(safeIndex + 1).padStart(2, "0")} /{" "}
                        {String(institutions.length).padStart(2, "0")}
                      </span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Subtle Auto-Advance Progress Line */}
              {institutions.length > 1 && (
                <motion.div
                  key={`progress-${activeTab}-${safeIndex}`}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 3, ease: "linear" }}
                  style={{ originX: 0 }}
                  className="h-[2px] w-full bg-gradient-to-r from-blue-500/70 to-white/60"
                />
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
