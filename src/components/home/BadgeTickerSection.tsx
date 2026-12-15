"use client";

import React from "react";
import {
  Megaphone,
  Film,
  Camera,
  Search,
  Target,
  Globe,
  MapPin,
  MessageCircle,
  GraduationCap,
  Trophy,
  Award,
  CalendarDays,
  BookOpen,
  CheckCircle2,
  Lock,
  School,
  type LucideIcon,
} from "lucide-react";

interface TickerItem {
  label: string;
  icon: LucideIcon;
}

const BADGES_ROW1: TickerItem[] = [
  { label: "ADMISSIONS MARKETING", icon: Megaphone },
  { label: "INSTAGRAM REELS", icon: Film },
  { label: "CAMPUS EVENT COVERAGE", icon: Camera },
  { label: "GOOGLE ADS COORDINATION", icon: Search },
  { label: "META AUDIENCE TARGETING", icon: Target },
  { label: "HIGH-SPEED SCHOOL WEBSITES", icon: Globe },
  { label: "LOCAL SEO & GOOGLE MAPS", icon: MapPin },
  { label: "1-CLICK WHATSAPP INQUIRY", icon: MessageCircle },
];

const BADGES_ROW2: TickerItem[] = [
  { label: "CBSE & ICSE CAMPAIGNS", icon: GraduationCap },
  { label: "ANNUAL SPORTS DAY COVERAGE", icon: Trophy },
  { label: "STUDENT ACHIEVEMENT POSTERS", icon: Award },
  { label: "MONTHLY CONTENT CALENDARS", icon: CalendarDays },
  { label: "PROSPECTUS & BROCHURES", icon: BookOpen },
  { label: "LEADERSHIP-VERIFIED WORKFLOWS", icon: CheckCircle2 },
  { label: "CONFIDENTIAL INSTITUTION DATA", icon: Lock },
  { label: "PRE-PRIMARY TO HIGHER SEC", icon: School },
];

export function BadgeTickerSection() {
  return (
    <section className="w-full bg-[#000000] py-12 sm:py-16 border-b border-white/[0.08] overflow-hidden relative">
      {/* Side gradient fade for seamless look */}
      <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none" />

      <div className="flex flex-col gap-3.5">
        {/* Row 1 */}
        <div className="flex overflow-hidden">
          <div className="animate-marquee">
            {[0, 1].map((track) => (
              <div
                key={track}
                aria-hidden={track === 1}
                className="flex shrink-0 items-center gap-3 pr-3"
              >
                {BADGES_ROW1.map((badge, idx) => {
                  const Icon = badge.icon;
                  return (
                    <div
                      key={`${track}-${idx}`}
                      className="font-mono text-xs font-semibold px-4 py-2.5 rounded-full bg-[#0b0b0e] border border-white/[0.12] text-white whitespace-nowrap flex items-center gap-2.5 hover:border-white/[0.28] transition-colors"
                    >
                      <Icon className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                      <span>{badge.label}</span>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        {/* Row 2 (reverse direction) */}
        <div className="flex overflow-hidden">
          <div
            className="animate-marquee"
            style={{ animationDirection: "reverse", animationDuration: "32s" }}
          >
            {[0, 1].map((track) => (
              <div
                key={track}
                aria-hidden={track === 1}
                className="flex shrink-0 items-center gap-3 pr-3"
              >
                {BADGES_ROW2.map((badge, idx) => {
                  const Icon = badge.icon;
                  return (
                    <div
                      key={`${track}-${idx}`}
                      className="font-mono text-xs font-semibold px-4 py-2.5 rounded-full bg-[#141418] border border-white/[0.1] text-zinc-300 whitespace-nowrap flex items-center gap-2.5 hover:text-white hover:border-white/[0.25] transition-colors"
                    >
                      <Icon className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                      <span>{badge.label}</span>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
