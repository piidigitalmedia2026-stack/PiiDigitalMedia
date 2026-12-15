import React from "react";
import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";
import {
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_E164,
  CONTACT_EMAIL,
  CONTACT_LOCATION,
} from "@/data/content";
import { Logo } from "@/components/Logo";

export function Footer() {
  return (
    <footer className="w-full bg-[#000000] text-white pt-14 sm:pt-20 pb-10 border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Directory */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-white/[0.08]">
          {/* Brand Column (6 cols) */}
          <div className="lg:col-span-6 flex flex-col gap-5">
            <Link href="/" className="flex items-center gap-3 group w-fit">
              <Logo size={42} />
              <div>
                <span className="font-heading font-extrabold text-white text-lg tracking-tight block group-hover:text-zinc-200 transition-colors">
                  Pii Digital Media
                </span>
                <span className="font-mono text-[10px] font-semibold tracking-widest text-zinc-400 uppercase">
                  Schools &amp; Colleges
                </span>
              </div>
            </Link>

            <p className="text-zinc-400 text-sm sm:text-base leading-relaxed max-w-sm">
              Complete digital marketing, reels, admission campaigns, and
              modern websites for schools and colleges.
            </p>

            <div className="flex flex-col gap-2.5 text-sm text-zinc-400 pt-1">
              <a
                href={`tel:${CONTACT_PHONE_E164}`}
                className="inline-flex items-center gap-2.5 hover:text-white transition-colors w-fit"
              >
                <Phone className="w-4 h-4 text-zinc-500" />
                <span>{CONTACT_PHONE_DISPLAY}</span>
              </a>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-flex items-center gap-2.5 hover:text-white transition-colors w-fit"
              >
                <Mail className="w-4 h-4 text-zinc-500" />
                <span>{CONTACT_EMAIL}</span>
              </a>
              <div className="inline-flex items-center gap-2.5 text-zinc-500">
                <MapPin className="w-4 h-4" />
                <span>{CONTACT_LOCATION}</span>
              </div>
            </div>
          </div>

          {/* Explore Column (3 cols) */}
          <div className="lg:col-span-3 flex flex-col gap-4">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-white">
              Explore
            </span>
            <ul className="flex flex-col gap-2.5 text-sm text-zinc-400">
              <li>
                <Link href="/#our-brands" className="hover:text-white transition-colors">
                  Partner Brands
                </Link>
              </li>
              <li>
                <Link href="/#services" className="hover:text-white transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/brands" className="hover:text-white transition-colors">
                  All Brands
                </Link>
              </li>
            </ul>
          </div>

          {/* Company Column (3 cols) */}
          <div className="lg:col-span-3 flex flex-col gap-4">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-white">
              Company
            </span>
            <ul className="flex flex-col gap-2.5 text-sm text-zinc-400">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/blogs" className="hover:text-white transition-colors">
                  Blogs
                </Link>
              </li>
              <li>
                <Link href="/#contact" className="hover:text-white transition-colors">
                  Book a Call
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>&copy; 2026 Pii Digital Media. All rights reserved.</p>
          <div className="font-mono text-[11px] tracking-widest text-zinc-400 uppercase flex items-center gap-3">
            <span>Create</span>
            <span className="text-zinc-700">&bull;</span>
            <span>Connect</span>
            <span className="text-zinc-700">&bull;</span>
            <span>Grow</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
