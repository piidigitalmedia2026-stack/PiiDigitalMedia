"use client";

import React from "react";
import {
  Phone,
  MapPin,
  MessageCircle,
  ArrowUpRight,
  ShieldCheck,
} from "lucide-react";
import {
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_E164,
  WHATSAPP_URL,
  CONTACT_LOCATION,
} from "@/data/content";
import { ContactForm } from "@/components/ContactForm";

export function ClosingCTASection() {
  return (
    <section
      id="contact"
      className="section-padding w-full bg-[#000000] relative overflow-hidden"
    >
      {/* Subtle ambient glow */}
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[300px] bg-blue-500/[0.05] rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Clear Headline & Direct Actions */}
          <div className="lg:col-span-5 flex flex-col gap-7 lg:sticky lg:top-28">
            <div>
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.1]">
                Ready to Elevate Your School&apos;s{" "}
                <span className="font-serif italic font-normal text-slate-300">
                  Digital Presence?
                </span>
              </h2>
              <p className="mt-4 text-base sm:text-lg text-zinc-400 leading-relaxed">
                Schedule a quick call to discuss admissions growth, social
                media, or a modern school website.
              </p>
            </div>

            {/* Clean Direct Contact Cards */}
            <div className="flex flex-col gap-3">
              <a
                href={`tel:${CONTACT_PHONE_E164}`}
                className="flex items-center justify-between p-4 sm:p-5 rounded-2xl bg-[#0b0b0e] border border-white/[0.08] hover:border-white/[0.24] hover:bg-[#121216] transition-all group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-xl bg-white/[0.05] border border-white/[0.08] flex items-center justify-center text-white shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-mono text-xs text-zinc-400 block">
                      Call Direct
                    </span>
                    <span className="font-heading text-base font-bold text-white">
                      {CONTACT_PHONE_DISPLAY}
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="w-5 h-5 text-zinc-500 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </a>

              <a
                href={`${WHATSAPP_URL}?text=Hello%20Pii%20Digital%20Media%2C%20we%20would%20like%20to%20schedule%20a%20discussion%20for%20our%20school.`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 sm:p-5 rounded-2xl bg-[#0b0b0e] border border-white/[0.08] hover:border-blue-400/35 hover:bg-[#121216] transition-all group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-xl bg-blue-500/10 border border-blue-400/20 flex items-center justify-center text-blue-400 shrink-0">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-mono text-xs text-zinc-400 block">
                      WhatsApp Desk
                    </span>
                    <span className="font-heading text-base font-bold text-white">
                      Chat with Strategy Lead
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="w-5 h-5 text-zinc-500 group-hover:text-blue-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </a>
            </div>

            {/* Subtle Location & Approval Footer */}
            <div className="flex flex-col gap-3 pt-2 text-sm text-zinc-400">
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-zinc-400 shrink-0" />
                <span>{CONTACT_LOCATION}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                <span>
                  100% leadership approval before anything goes live.
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Clean Consultation Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
