"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  Share2,
  Layers,
  Video,
  Users,
  Target,
  Megaphone,
  Globe,
  Search,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import { SERVICES } from "@/data/content";
import { ServiceDetail } from "@/types";

const ICONS: Record<string, LucideIcon> = {
  Share2,
  Layers,
  Video,
  Users,
  Target,
  Megaphone,
  Globe,
  Search,
  TrendingUp,
};

const CATEGORY_STYLES: Record<
  ServiceDetail["category"],
  { glow: string; iconBg: string; iconColor: string; badge: string }
> = {
  "Digital Marketing": {
    glow: "from-blue-500/20 via-cyan-500/5 to-transparent",
    iconBg: "bg-blue-500/15 border-blue-400/25",
    iconColor: "text-blue-400",
    badge: "text-blue-300 border-blue-400/20 bg-blue-500/10",
  },
  "Growth Marketing": {
    glow: "from-emerald-500/20 via-teal-500/5 to-transparent",
    iconBg: "bg-emerald-500/15 border-emerald-400/25",
    iconColor: "text-emerald-400",
    badge: "text-emerald-300 border-emerald-400/20 bg-emerald-500/10",
  },
  "Creative & Media": {
    glow: "from-purple-500/20 via-fuchsia-500/5 to-transparent",
    iconBg: "bg-purple-500/15 border-purple-400/25",
    iconColor: "text-purple-400",
    badge: "text-purple-300 border-purple-400/20 bg-purple-500/10",
  },
  "Web & Tech": {
    glow: "from-amber-500/20 via-orange-500/5 to-transparent",
    iconBg: "bg-amber-500/15 border-amber-400/25",
    iconColor: "text-amber-400",
    badge: "text-amber-300 border-amber-400/20 bg-amber-500/10",
  },
  "Strategy & Branding": {
    glow: "from-indigo-500/20 via-violet-500/5 to-transparent",
    iconBg: "bg-indigo-500/15 border-indigo-400/25",
    iconColor: "text-indigo-400",
    badge: "text-indigo-300 border-indigo-400/20 bg-indigo-500/10",
  },
  "Retention & Automation": {
    glow: "from-rose-500/20 via-pink-500/5 to-transparent",
    iconBg: "bg-rose-500/15 border-rose-400/25",
    iconColor: "text-rose-400",
    badge: "text-rose-300 border-rose-400/20 bg-rose-500/10",
  },
};

const CATEGORIES = [
  "All",
  "Digital Marketing",
  "Growth Marketing",
  "Creative & Media",
  "Web & Tech",
  "Strategy & Branding",
];

export function ExpandableServicesSection() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredServices =
    activeCategory === "All"
      ? SERVICES
      : SERVICES.filter((s) => s.category === activeCategory);

  return (
    <section
      id="services"
      className="section-padding w-full bg-[#000000] border-b border-white/[0.08]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Clean Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Services Built for{" "}
              <span className="font-serif italic font-normal text-slate-300">
                School Growth.
              </span>
            </h2>
          </div>

          <Link
            href="/services"
            className="w-fit font-mono text-xs sm:text-sm text-zinc-300 hover:text-white inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/[0.04] border border-white/[0.1] hover:border-white/[0.25] transition-colors group shrink-0"
          >
            <span>All Services</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </div>

        {/* Animated Category Filter Pills */}
        <div className="flex overflow-x-auto sm:flex-wrap no-scrollbar pb-2 sm:pb-0 gap-2 mb-8 sm:mb-10 -mx-4 px-4 sm:mx-0 sm:px-0">
          {CATEGORIES.map((cat) => {
            const isSelected = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`relative font-mono text-xs sm:text-sm px-4 py-2 rounded-full transition-colors cursor-pointer shrink-0 border ${
                  isSelected
                    ? "text-black font-semibold border-white"
                    : "bg-white/[0.03] border-white/[0.08] text-zinc-400 hover:text-white hover:border-white/[0.2]"
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="serviceFilterPill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-white"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>

        {/* Visual-First Service Cards Grid (2 per row on mobile, 3 on desktop) */}
        <motion.div
          layout
          className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service, idx) => {
              const Icon = ICONS[service.icon] || Globe;
              const style = CATEGORY_STYLES[service.category];

              return (
                <motion.div
                  layout
                  key={service.slug}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25 }}
                >
                  <Link
                    href={`/services/${service.slug}`}
                    className="group relative h-full rounded-2xl sm:rounded-3xl bg-[#0c0c0f] border border-white/[0.08] hover:border-white/[0.24] overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_48px_rgba(0,0,0,0.65)]"
                  >
                    {/* Top Visual Stage */}
                    <div className="relative h-24 sm:h-40 w-full overflow-hidden border-b border-white/[0.06] bg-[#101014] flex items-center justify-between px-3.5 sm:px-6">
                      {/* Ambient Category Gradient */}
                      <div
                        className={`absolute inset-0 bg-gradient-to-br ${style.glow} opacity-80 group-hover:opacity-100 transition-opacity duration-300`}
                      />
                      {/* Subtle Grid Pattern */}
                      <div
                        className="absolute inset-0 opacity-[0.07]"
                        style={{
                          backgroundImage:
                            "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
                          backgroundSize: "18px 18px",
                        }}
                      />

                      {/* Large Hero Icon */}
                      <div
                        className={`relative z-10 w-10 h-10 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl border ${style.iconBg} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}
                      >
                        <Icon className={`w-5 h-5 sm:w-8 sm:h-8 ${style.iconColor}`} />
                      </div>

                      {/* Large Index Watermark + Category Pill */}
                      <div className="relative z-10 flex flex-col items-end justify-center sm:justify-between h-full py-3 sm:py-5">
                        <span
                          className={`hidden sm:inline-flex font-mono text-[10px] sm:text-[11px] px-2.5 py-1 rounded-full border ${style.badge} uppercase tracking-wider`}
                        >
                          {service.category}
                        </span>
                        <span className="font-mono text-2xl sm:text-4xl font-black text-white/[0.08] group-hover:text-white/[0.16] transition-colors select-none">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                      </div>
                    </div>

                    {/* Minimal Card Content */}
                    <div className="p-3.5 sm:p-6 flex flex-col justify-between flex-1 gap-3 sm:gap-5">
                      <div>
                        <h3 className="font-heading text-sm sm:text-xl font-bold text-white group-hover:text-blue-200 transition-colors leading-snug">
                          {service.shortTitle || service.title}
                        </h3>
                        <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-zinc-400 leading-relaxed line-clamp-2">
                          {service.summary}
                        </p>
                      </div>

                      {/* Clean Footer CTA */}
                      <div className="pt-2.5 sm:pt-4 border-t border-white/[0.06] flex items-center justify-between">
                        <span className="font-mono text-[10px] sm:text-xs text-zinc-400 group-hover:text-white transition-colors">
                          {service.deliverables.length} Deliverables
                        </span>
                        <span className="font-mono text-[11px] sm:text-xs font-semibold text-white inline-flex items-center gap-1 sm:gap-1.5">
                          <span>Explore</span>
                          <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
