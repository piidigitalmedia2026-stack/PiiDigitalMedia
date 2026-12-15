"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronRight } from "lucide-react";
import { SCHOOLS, COLLEGES } from "@/data/content";

export function HeroSection() {
  const brandLogos = [...SCHOOLS, ...COLLEGES].filter((item) => item.logo);

  return (
    <section className="relative w-full overflow-hidden bg-black pt-16 sm:pt-24 lg:pt-36 pb-16 sm:pb-24 border-b border-white/[0.08] blueprint-canvas">
      {/* Subtle architectural background */}
      <div className="absolute inset-0 blueprint-lines opacity-60 pointer-events-none" />
      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center z-10">
        
        {/* Editorial Kicker */}
        <div className="inline-flex items-center gap-3 mb-6 sm:mb-8">
          <span className="h-px w-6 bg-white/25" />
          <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-zinc-400">
            Digital Presence for Schools &amp; Colleges
          </span>
          <span className="h-px w-6 bg-white/25" />
        </div>

        {/* Headline with Plus Jakarta Sans & Newsreader Italic Accent */}
        <h1 className="font-heading text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.12] sm:leading-[1.08] max-w-4xl text-sheen">
          Great Schools &amp; Colleges Deserve to Be <span className="font-serif italic font-normal text-slate-300">Seen.</span>
        </h1>

        {/* Subtitle in Inter */}
        <p className="mt-4 sm:mt-6 text-sm sm:text-lg lg:text-xl text-[#a1a1aa] max-w-2xl font-normal leading-relaxed">
          We manage the complete digital marketing and online presence for schools and colleges: high-converting admission websites, weekly reels, campus event coverage, Google Ads, and Meta campaigns.
        </p>

        {/* 2 CTAs */}
        <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full sm:w-auto">
          {/* Primary CTA: Clean White + Black Text */}
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              const el = document.getElementById("contact");
              if (el) {
                el.scrollIntoView({ behavior: "smooth" });
              } else {
                window.location.hash = "contact";
              }
            }}
            className="w-full sm:w-auto h-11 sm:h-12 px-7 sm:px-8 rounded-xl bg-white hover:bg-zinc-200 text-black font-semibold text-xs sm:text-sm transition-all flex items-center justify-center gap-2 active:scale-[0.98] cursor-pointer"
          >
            <span>Book Free Call</span>
            <ArrowRight className="w-4 h-4" />
          </a>

          {/* Secondary CTA: Transparent + Soft Border */}
          <Link
            href="/brands"
            className="w-full sm:w-auto h-11 sm:h-12 px-7 sm:px-8 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.12] hover:border-white/[0.25] text-white font-medium text-xs sm:text-sm transition-all flex items-center justify-center gap-2 active:scale-[0.98]"
          >
            <span>Explore Our Brands</span>
            <ChevronRight className="w-4 h-4 text-[#71717a]" />
          </Link>
        </div>

      </div>

      {/* Full-Width Edge-to-Edge Scrolling Partner Brand Logos */}
      <div className="relative z-10 mt-10 sm:mt-14 pt-6 sm:pt-8 border-t border-white/[0.08] w-full">
        <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#71717a] mb-4 text-center px-4">
          Trusted By Our Partner Schools &amp; Colleges
        </p>
        <div className="relative w-full overflow-hidden">
          <div className="animate-marquee">
            {[0, 1].map((track) => (
              <div
                key={track}
                aria-hidden={track === 1}
                className="flex shrink-0 items-center gap-4 sm:gap-6 pr-4 sm:pr-6"
              >
                {[...brandLogos, ...brandLogos].map((brand, idx) => (
                  <a
                    key={`${track}-${brand.slug}-${idx}`}
                    href={brand.website || "#our-brands"}
                    target={brand.website ? "_blank" : undefined}
                    rel={brand.website ? "noopener noreferrer" : undefined}
                    title={brand.name}
                    tabIndex={track === 1 ? -1 : undefined}
                    className="shrink-0 h-14 sm:h-16 px-4 sm:px-5 rounded-xl bg-[#f8f8fa] border border-white/15 flex items-center justify-center hover:bg-white transition-colors"
                  >
                    <Image
                      src={brand.logo!}
                      alt={track === 0 ? brand.name : ""}
                      width={140}
                      height={44}
                      className="h-9 sm:h-10 w-auto max-w-[130px] sm:max-w-[150px] object-contain"
                    />
                  </a>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
