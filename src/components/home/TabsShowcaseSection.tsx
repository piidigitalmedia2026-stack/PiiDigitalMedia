"use client";

import React, { useState, useRef } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Search,
  Video,
  Target,
  Users,
  Sparkles,
} from "lucide-react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "framer-motion";

const TAB_DATA = [
  {
    step: "01",
    phase: "Discover",
    shortLabel: "Get Found Online",
    headline: "Be Visible Where Parents Search",
    description:
      "Appear at the top of Google Search, Maps, and Instagram when local families look for schools.",
    channels: ["Google Search Ads", "Local SEO & Maps", "Instagram Reels"],
    icon: Search,
    outcome: "Top local search visibility every week",
  },
  {
    step: "02",
    phase: "Trust",
    shortLabel: "Show Real Campus Life",
    headline: "Build Instant Confidence with Parents",
    description:
      "Replace generic stock photos with authentic reels of your students, teachers, and campus.",
    channels: ["Campus Reels", "Student Spotlights", "Facilities Tour"],
    icon: Video,
    outcome: "Higher parent engagement & brand trust",
  },
  {
    step: "03",
    phase: "Enquire",
    shortLabel: "Capture Inquiries",
    headline: "Turn Views into Campus Visits",
    description:
      "Make it effortless for interested parents to enquire in one click via WhatsApp or fast mobile forms.",
    channels: ["Admission Ads", "Mobile Inquiry Forms", "1-Click WhatsApp"],
    icon: Target,
    outcome: "Qualified admission leads sent to your desk",
  },
  {
    step: "04",
    phase: "Enrol",
    shortLabel: "Confirm Admissions",
    headline: "Support Visits Through Enrolment",
    description:
      "Keep parents informed with clear fee guides, open-day updates, and timely admission reminders.",
    channels: ["Open Day Campaigns", "Parent Guides", "Admission Updates"],
    icon: Users,
    outcome: "More walk-ins converted into enrollments",
  },
];

export function TabsShowcaseSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState(0);
  const [segmentProgress, setSegmentProgress] = useState(0);
  const isClickingRef = useRef(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (isClickingRef.current) return;

    const numTabs = TAB_DATA.length;
    const clampedProgress = Math.min(0.999, Math.max(0, latest));
    const targetTab = Math.floor(clampedProgress * numTabs);

    const tabStart = targetTab / numTabs;
    const currentTabProgress = (clampedProgress - tabStart) * numTabs;

    setActiveTab(targetTab);
    setSegmentProgress(currentTabProgress);
  });

  const handleTabClick = (idx: number) => {
    setActiveTab(idx);
    setSegmentProgress(0.5);

    if (window.innerWidth < 1024) return;

    isClickingRef.current = true;

    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const containerTop = rect.top + scrollTop;
      const totalScrollable =
        containerRef.current.offsetHeight - window.innerHeight;

      const targetRatio = (idx + 0.5) / TAB_DATA.length;
      const targetScroll = containerTop + targetRatio * totalScrollable;

      window.scrollTo({
        top: targetScroll,
        behavior: "smooth",
      });
    }

    setTimeout(() => {
      isClickingRef.current = false;
    }, 700);
  };

  const current = TAB_DATA[activeTab];
  const CurrentIcon = current.icon;

  return (
    <section
      ref={containerRef}
      className="relative w-full bg-[#000000] border-b border-white/[0.08] h-auto lg:h-[340vh]"
    >
      {/* Sticky Frame on Desktop, Natural Flow on Mobile */}
      <div className="relative lg:sticky lg:top-0 lg:h-[100dvh] w-full flex flex-col justify-center overflow-x-clip py-16 sm:py-20 lg:py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto w-full">
          {/* Clean Section Header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 sm:mb-8 lg:mb-10">
            <div className="max-w-2xl">
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
                From Discovery to{" "}
                <span className="font-serif italic font-normal text-slate-300">
                  Enrolment.
                </span>
              </h2>
            </div>

            <div className="hidden sm:inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#141416] border border-white/[0.08] text-xs sm:text-sm font-mono text-zinc-300 shrink-0">
              <span>Stage</span>
              <span className="text-white font-bold">
                {current.step} / 04
              </span>
            </div>
          </div>

          {/* 4 Simple Stage Tabs — Horizontal Pill Strip on Mobile, Grid on Tablet/Desktop */}
          <div className="flex sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-4 mb-5 sm:mb-7 overflow-x-auto no-scrollbar pb-1 sm:pb-0">
            {TAB_DATA.map((item, idx) => {
              const isActive = idx === activeTab;
              const isPast = idx < activeTab;
              const fillPercent = isPast
                ? 100
                : isActive
                ? Math.max(12, Math.min(100, Math.round(segmentProgress * 100)))
                : 0;

              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => handleTabClick(idx)}
                  className={`relative shrink-0 sm:shrink px-4 py-2.5 sm:p-5 rounded-full sm:rounded-2xl text-left transition-all duration-300 cursor-pointer border overflow-hidden ${
                    isActive
                      ? "bg-[#141416] border-white/[0.24] shadow-[0_12px_30px_rgba(0,0,0,0.5)]"
                      : "bg-[#09090b] border-white/[0.08] hover:border-white/[0.18] hover:bg-[#141416]/60"
                  }`}
                >
                  {/* Top Progress Track (Tablet/Desktop) */}
                  <div className="hidden sm:block absolute top-0 left-0 right-0 h-[3px] bg-white/[0.06]">
                    <div
                      className={`h-full bg-[#3b82f6] transition-[width] ${
                        isActive ? "duration-75" : "duration-300"
                      }`}
                      style={{ width: `${fillPercent}%` }}
                    />
                  </div>

                  {/* Mobile Pill Layout */}
                  <div className="flex sm:hidden items-center gap-2 whitespace-nowrap">
                    <span
                      className={`font-mono text-xs font-bold ${
                        isActive ? "text-[#3b82f6]" : "text-zinc-500"
                      }`}
                    >
                      {item.step}
                    </span>
                    <span
                      className={`font-heading text-xs font-semibold ${
                        isActive ? "text-white" : "text-zinc-400"
                      }`}
                    >
                      {item.phase}
                    </span>
                  </div>

                  {/* Tablet/Desktop Card Layout */}
                  <div className="hidden sm:flex items-center justify-between mb-1.5 pt-0.5">
                    <span
                      className={`font-mono text-sm font-bold ${
                        isActive ? "text-[#3b82f6]" : "text-zinc-500"
                      }`}
                    >
                      {item.step}
                    </span>
                    <span
                      className={`font-mono text-xs uppercase tracking-wider ${
                        isActive ? "text-zinc-200" : "text-zinc-500"
                      }`}
                    >
                      {item.phase}
                    </span>
                  </div>

                  <div
                    className={`hidden sm:block font-heading text-base lg:text-lg font-bold leading-snug ${
                      isActive ? "text-white" : "text-zinc-400"
                    }`}
                  >
                    {item.shortLabel}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Main Stage Card — Larger Fonts, Less Clutter */}
          <div className="relative rounded-2xl sm:rounded-3xl bg-[#0b0b0e] border border-white/[0.08] p-5 sm:p-8 lg:p-12 overflow-hidden shadow-2xl">
            {/* Subtle Step Watermark */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`watermark-${current.step}`}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 0.08, scale: 1 }}
                exit={{ opacity: 0, scale: 1.08 }}
                transition={{ duration: 0.35 }}
                className="absolute -right-2 -bottom-8 select-none hidden md:block pointer-events-none text-[160px] lg:text-[210px] font-black font-mono text-white leading-none"
              >
                {current.step}
              </motion.div>
            </AnimatePresence>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center relative z-10"
              >
                {/* Left: Clear Message */}
                <div className="lg:col-span-7 flex flex-col gap-4 sm:gap-5">
                  <span className="w-fit font-mono text-xs sm:text-sm px-3.5 py-1 rounded-full bg-white/[0.05] border border-white/[0.1] text-blue-300 uppercase tracking-wider">
                    Step {current.step} &bull; {current.phase}
                  </span>

                  <h3 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white leading-tight">
                    {current.headline}
                  </h3>

                  <p className="text-base sm:text-lg lg:text-xl text-zinc-300 leading-relaxed max-w-2xl">
                    {current.description}
                  </p>

                  {/* 3 Clean Deliverable Pills */}
                  <div className="flex flex-wrap gap-2.5 pt-1">
                    {current.channels.map((ch) => (
                      <span
                        key={ch}
                        className="font-mono text-xs sm:text-sm px-3.5 py-2 rounded-xl bg-[#141416] border border-white/[0.09] text-white flex items-center gap-2"
                      >
                        <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" />
                        <span>{ch}</span>
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right: Single Clear Outcome Card */}
                <div className="lg:col-span-5">
                  <div className="rounded-2xl bg-[#141416] border border-white/[0.1] p-5 sm:p-7 flex flex-col justify-between gap-6 shadow-xl">
                    <div className="flex items-center gap-3.5">
                      <div className="w-11 h-11 rounded-xl bg-blue-500/10 border border-blue-400/20 flex items-center justify-center text-blue-400 shrink-0">
                        <CurrentIcon className="w-5 h-5" />
                      </div>
                      <div className="font-mono text-xs sm:text-sm uppercase tracking-wider text-zinc-400">
                        Key Result
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Sparkles className="w-5 h-5 text-blue-400 shrink-0 mt-1" />
                      <p className="font-heading text-lg sm:text-xl lg:text-2xl font-bold text-white leading-snug">
                        {current.outcome}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-white/[0.08] flex items-center justify-end">
                      <a
                        href="#services"
                        className="font-mono text-sm font-semibold text-white hover:text-blue-300 inline-flex items-center gap-2 transition-colors group"
                      >
                        <span>View Services</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
