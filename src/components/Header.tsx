"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { WHATSAPP_URL } from "@/data/content";
import { Logo } from "@/components/Logo";

const NAV_LINKS = [
  { href: "/#services", label: "Services" },
  { href: "/brands", label: "Our Brands" },
  { href: "/blogs", label: "Blogs" },
  { href: "/about", label: "About" },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLogoClick = (e: React.MouseEvent) => {
    setMobileMenuOpen(false);
    if (pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const scrollToSection = (id: string) => {
    const wasMobileOpen = mobileMenuOpen;
    setMobileMenuOpen(false);
    const runScroll = () => {
      document
        .getElementById(id)
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    if (wasMobileOpen) {
      setTimeout(runScroll, 240);
    } else {
      runScroll();
    }
  };

  const handleBookCallClick = (e: React.MouseEvent) => {
    if (pathname === "/") {
      e.preventDefault();
      scrollToSection("contact");
    } else {
      setMobileMenuOpen(false);
    }
  };

  const handleNavClick = (e: React.MouseEvent, href: string) => {
    if (href.startsWith("/#") && pathname === "/") {
      e.preventDefault();
      scrollToSection(href.slice(2));
    } else {
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full px-3 sm:px-6 pt-2.5 sm:pt-3.5 pb-1 pointer-events-none">
      <div
        className={`pointer-events-auto relative w-full max-w-[1400px] mx-auto rounded-2xl transition-all duration-300 ${
          scrolled
            ? "bg-[#09090b]/88 backdrop-blur-2xl border border-white/[0.14] shadow-[0_16px_48px_rgba(0,0,0,0.85)]"
            : "bg-[#09090b]/70 backdrop-blur-xl border border-white/[0.1] shadow-[0_8px_32px_rgba(0,0,0,0.55)]"
        }`}
      >
        {/* Subtle top hairline */}
        <div className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none" />

        <div className="px-4 sm:px-6 h-14 sm:h-[62px] flex items-center justify-between gap-3">
          {/* Brand Logo & Tag */}
          <Link href="/" onClick={handleLogoClick} className="flex items-center gap-2.5 sm:gap-3 shrink-0 cursor-pointer group">
            <Logo size={30} />
            <div className="flex flex-col justify-center">
              <span className="font-heading font-bold text-white text-[13.5px] sm:text-[15px] tracking-tight leading-tight group-hover:text-zinc-300 transition-colors">
                Pii Digital Media
              </span>
              <span className="font-mono text-[7.5px] sm:text-[8.5px] tracking-[0.18em] text-[#71717a] uppercase font-medium">
                SCHOOLS &amp; COLLEGES
              </span>
            </div>
          </Link>

          {/* Center Desktop Navigation: Segmented Glass Dock */}
          <nav className="hidden lg:flex items-center gap-1 p-1 rounded-xl bg-white/[0.03] border border-white/[0.07]">
            {NAV_LINKS.map((item) => {
              const isActive =
                item.href !== "/#services" && pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`relative px-3 py-1.5 rounded-lg text-xs xl:text-[13px] font-medium transition-colors flex items-center gap-1.5 ${
                    isActive ? "text-white" : "text-[#a1a1aa] hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-nav-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-lg bg-white/[0.09] border border-white/[0.12] -z-10"
                    />
                  )}
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right Action CTAs */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <a
              href={`${WHATSAPP_URL}?text=Hello%20Pii%20Digital%20Media%2C%20we%20would%20like%20to%20discuss%20marketing%20for%20our%20institution.`}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 h-9 px-3.5 rounded-xl bg-transparent border border-white/[0.1] hover:border-white/[0.25] hover:bg-white/[0.04] text-xs font-medium text-zinc-300 hover:text-white transition-all"
            >
              <span>WhatsApp</span>
            </a>

            <Link
              href="/#contact"
              onClick={handleBookCallClick}
              className="group h-8 sm:h-9 px-3.5 sm:px-4 rounded-xl bg-white hover:bg-zinc-200 text-black text-[11px] sm:text-xs font-semibold tracking-tight transition-all flex items-center gap-1.5 active:scale-[0.98]"
            >
              <span>Book Free Call</span>
              <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-white/[0.05] border border-white/[0.12] flex items-center justify-center text-white hover:bg-white/[0.1] transition-colors cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-4 h-4 text-white" /> : <Menu className="w-4 h-4 text-white" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22 }}
              className="lg:hidden border-t border-white/[0.08] bg-[#09090b]/95 rounded-b-2xl px-4 py-5 overflow-hidden"
            >
              <div className="flex flex-col gap-1.5">
                {NAV_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className={`px-3.5 py-3 rounded-xl text-sm font-medium transition-colors min-h-[44px] flex items-center gap-2 ${
                      item.href !== "/#services" && pathname.startsWith(item.href)
                        ? "text-white bg-white/[0.08] border border-white/[0.12]"
                        : "text-[#a1a1aa] hover:text-white hover:bg-white/[0.05]"
                    }`}
                  >
                    <span>{item.label}</span>
                  </Link>
                ))}

                <div className="pt-3 mt-2 border-t border-white/[0.08] flex flex-col gap-2.5">
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 text-center rounded-xl bg-white/[0.03] border border-white/[0.1] text-white font-medium text-xs flex items-center justify-center gap-2 min-h-[44px]"
                  >
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    <span>WhatsApp Desk</span>
                  </a>
                  <Link
                    href="/#contact"
                    onClick={handleBookCallClick}
                    className="w-full py-3 text-center rounded-xl bg-white text-black font-semibold text-xs flex items-center justify-center gap-1.5 shadow-sm min-h-[44px]"
                  >
                    <span>Book Free Call</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
