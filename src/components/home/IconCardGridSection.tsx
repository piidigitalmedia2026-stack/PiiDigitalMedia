"use client";

import React from "react";
import { motion } from "framer-motion";
import { Globe, Target, ShieldCheck, Layers } from "lucide-react";

const PILLARS = [
  {
    step: "01",
    icon: Globe,
    title: "Websites & Search Visibility",
    desc: "Fast, mobile-ready school websites and Google Search presence built for parents.",
    tag: "First Impression",
    glow: "from-blue-500/15 via-cyan-500/5 to-transparent",
    iconStyle: "bg-blue-500/15 border-blue-400/25 text-blue-400",
  },
  {
    step: "02",
    icon: Target,
    title: "Aligned to School Calendars",
    desc: "Campaigns timed around admission cycles, sports meets, and annual events.",
    tag: "Academic Timing",
    glow: "from-emerald-500/15 via-teal-500/5 to-transparent",
    iconStyle: "bg-emerald-500/15 border-emerald-400/25 text-emerald-400",
  },
  {
    step: "03",
    icon: ShieldCheck,
    title: "Verified Before Publishing",
    desc: "Every date, circular, and student milestone is approved by school leadership first.",
    tag: "100% Accuracy",
    glow: "from-purple-500/15 via-fuchsia-500/5 to-transparent",
    iconStyle: "bg-purple-500/15 border-purple-400/25 text-purple-400",
  },
  {
    step: "04",
    icon: Layers,
    title: "Dedicated Brand Identity",
    desc: "Separate creative direction, voice, and private analytics for every institution.",
    tag: "Exclusive Setup",
    glow: "from-amber-500/15 via-orange-500/5 to-transparent",
    iconStyle: "bg-amber-500/15 border-amber-400/25 text-amber-400",
  },
];

export function IconCardGridSection() {
  return (
    <section className="section-padding w-full bg-[#000000] border-b border-white/[0.08]">
      <div className="max-w-7xl mx-auto">
        {/* Clean Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-14">
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight max-w-xl">
            Built Specifically for{" "}
            <span className="font-serif italic font-normal text-slate-300">
              Schools.
            </span>
          </h2>
          <p className="text-base sm:text-lg font-medium text-zinc-400 max-w-md leading-relaxed">
            Tailored to parent expectations, academic timelines, and school
            standards.
          </p>
        </div>

        {/* 2x2 Visual Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.step}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.35, delay: idx * 0.07 }}
                className="group relative rounded-3xl bg-[#0b0b0e] border border-white/[0.08] hover:border-white/[0.22] p-7 sm:p-9 overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_48px_rgba(0,0,0,0.65)] flex flex-col justify-between gap-8"
              >
                {/* Ambient Corner Glow */}
                <div
                  className={`pointer-events-none absolute -top-20 -right-20 w-64 h-64 rounded-full bg-gradient-to-br ${pillar.glow} blur-2xl opacity-60 group-hover:opacity-100 transition-opacity duration-500`}
                />

                {/* Top Visual Row: Large Icon + Giant Step Number */}
                <div className="relative z-10 flex items-start justify-between">
                  <div
                    className={`w-14 h-14 rounded-2xl border ${pillar.iconStyle} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}
                  >
                    <Icon className="w-7 h-7" />
                  </div>

                  <span className="font-mono text-4xl sm:text-5xl font-black text-white/[0.06] group-hover:text-white/[0.14] transition-colors select-none leading-none">
                    {pillar.step}
                  </span>
                </div>

                {/* Content */}
                <div className="relative z-10">
                  <span className="font-mono text-[11px] uppercase tracking-widest text-zinc-500 block mb-2">
                    {pillar.tag}
                  </span>
                  <h3 className="font-heading text-xl sm:text-2xl font-bold text-white tracking-tight mb-2.5 group-hover:text-blue-200 transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="text-sm sm:text-base text-zinc-400 leading-relaxed max-w-md">
                    {pillar.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
