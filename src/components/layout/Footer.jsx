"use client";

import Link from "next/link";
import Image from "next/image";
import {
  Phone,
  Mail,
  MapPin,
  ArrowRight,
  ArrowUp,
} from "lucide-react";
import { companyInfo } from "@/data/company";
import Button from "@/components/common/Button";
import logoWhite from "@/assets/logos/sealforge-white.png";

export default function Footer() {
  const scrollToTop = () => {
    if (window.__lenis) {
      window.__lenis.scrollTo(0, {
        duration: 1.5,
        easing: (t) =>
          t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2,
      });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const pageLinks = [
    { name: "Home", href: "/" },
    { name: "Products", href: "/products" },
    { name: "About Us", href: "/about" },
    { name: "Technical Enquiry", href: "/contact#conversation" },
    { name: "Contact & Location", href: "/contact#location" },
  ];

  return (
    <footer className="bg-[#070d1c] text-slate-200 relative overflow-hidden border-t-2 border-slate-800" id="contact">
      {/* 1. Background Video Layer */}
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none opacity-65 motion-reduce:hidden z-0"
        aria-hidden="true"
      >
        <source src="/videos/sealforge-engineering.webm" type="video/webm" />
        <source src="/videos/sealforge-engineering.mp4" type="video/mp4" />
      </video>

      {/* 2. Contrast & Readability Overlay Layer */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-[#070d1c]/95 via-[#070d1c]/80 to-[#070d1c]/100 pointer-events-none z-[1]"
        aria-hidden="true"
      />

      {/* Top Gradient Laser Line */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-amber-400 via-brand-500 to-transparent z-20" />

      {/* 3. Footer Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-14 lg:pt-16 pb-6 sm:pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Column 1: Brand, Tagline & Mission */}
          <div className="lg:col-span-5 space-y-5">
            <div className="space-y-3">
              <Link href="/" className="inline-block">
                <div className="h-14 sm:h-16 lg:h-[72px] w-auto flex items-center">
                  <Image
                    src={logoWhite}
                    alt="SealForge Engineering logo"
                    loading="lazy"
                    className="h-14 sm:h-16 lg:h-[72px] w-auto object-contain"
                  />
                </div>
              </Link>
            </div>

            <p className="text-sm text-slate-300 leading-relaxed max-w-md font-normal">
              Specialized Indian manufacturers of high-integrity mechanical seals, water-lubricated cutlass sleeve bearings, and corrosive-service chemical pumps engineered for severe operating environments.
            </p>
          </div>

          {/* Column 2: Quick Navigation */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-sm font-extrabold text-white uppercase tracking-wider">
              Quick Navigation
            </h4>
            <ul className="space-y-3 text-sm">
              {pageLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-slate-300 hover:text-white hover:translate-x-1 inline-flex items-center gap-2 transition-all"
                  >
                    <ArrowRight className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span>{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Registered Office & Direct Action */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-xs font-mono font-bold text-bronze-300 uppercase tracking-widest">
              Registered Office &amp; Works
            </h4>

            <div className="bg-white text-brand-950 border border-white/80 rounded-2xl p-5 sm:p-6 space-y-4 shadow-[0_20px_48px_-16px_rgba(0,0,0,0.5)]">
              <div className="flex items-start gap-3.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#253664] text-bronze-300">
                  <MapPin className="w-4 h-4" />
                </span>
                <div className="space-y-1 min-w-0">
                  <span className="font-bold text-[#253664] block text-xs uppercase tracking-wider font-mono">
                    Mumbai Facility
                  </span>
                  <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                    {companyInfo.address.full}
                  </p>
                </div>
              </div>

              <div className="pt-3.5 border-t border-slate-200/80 space-y-2.5 text-xs font-mono">
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-bronze-600 shrink-0" />
                  <a
                    href={`tel:${companyInfo.phone.replace(/\s+/g, "")}`}
                    className="text-brand-950 hover:text-[#253664] font-bold transition-colors"
                  >
                    {companyInfo.phoneDisplay}
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-bronze-600 shrink-0" />
                  <a
                    href={`mailto:${companyInfo.email}`}
                    className="text-slate-700 hover:text-[#253664] font-medium transition-colors break-all"
                  >
                    {companyInfo.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="pt-2 flex items-center gap-5">
              <div className="flex-1 min-w-0">
                <Button
                  variant="primary"
                  href="/contact#conversation"
                  className="w-full"
                >
                  Submit Technical Enquiry
                </Button>
              </div>
              <button
                type="button"
                onClick={scrollToTop}
                className="h-11 w-11 shrink-0 rounded-xl bg-white hover:bg-slate-100 text-[#0a1122] shadow-sm flex items-center justify-center transition-colors cursor-pointer"
                title="Back to Top"
                aria-label="Scroll to top"
              >
                <ArrowUp className="w-4 h-4 stroke-[2.25]" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright Bar Directly Above Watermark */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-2 pb-2 sm:pb-3">
        <div className="border-t border-white/10 pt-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
          <p className="text-xs text-slate-400 font-mono">
            © {new Date().getFullYear()} SealForge Engineering. All Rights Reserved.
          </p>
          <p className="text-[11px] font-mono uppercase tracking-widest text-slate-500">
            Mumbai, Maharashtra · India
          </p>
        </div>
      </div>

      {/* Signature Architectural Accent: Mobile Stretched SVG + Desktop Natural Full-Width Typography */}
      <div className="relative z-10 w-full overflow-hidden select-none pointer-events-none h-[13.5vw] sm:h-[11.8vw] px-3 sm:px-6 lg:px-8">
        {/* Mobile: Full-width stretched tall watermark */}
        <svg
          viewBox="0 0 1000 140"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="sm:hidden w-full h-[21vw] block text-white/55 [mask-image:linear-gradient(to_bottom,rgba(0,0,0,1)_0%,rgba(0,0,0,0.7)_42%,rgba(0,0,0,0)_88%)] [-webkit-mask-image:linear-gradient(to_bottom,rgba(0,0,0,1)_0%,rgba(0,0,0,0.7)_42%,rgba(0,0,0,0)_88%)]"
        >
          <text
            x="500"
            y="130"
            textAnchor="middle"
            textLength="990"
            lengthAdjust="spacingAndGlyphs"
            fontSize="165"
            fontWeight="900"
            fill="currentColor"
          >
            SEALFORGE
          </text>
        </svg>

        {/* Tablet & Desktop: Natural un-stretched full-width proportions with side breathing room */}
        <div className="hidden sm:block w-full text-center font-black tracking-tight text-[17.2vw] leading-none uppercase text-white/55 -mt-1.5 [mask-image:linear-gradient(to_bottom,rgba(0,0,0,1)_0%,rgba(0,0,0,0.7)_40%,rgba(0,0,0,0)_88%)] [-webkit-mask-image:linear-gradient(to_bottom,rgba(0,0,0,1)_0%,rgba(0,0,0,0.7)_40%,rgba(0,0,0,0)_88%)]">
          SEALFORGE
        </div>

        {/* Seamless Bottom Edge Dissolve */}
        <div className="absolute inset-x-0 bottom-0 h-6 sm:h-12 bg-gradient-to-t from-[#070d1c] to-transparent pointer-events-none" />
      </div>
    </footer>
  );
}
