"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Phone, Mail, ArrowRight, ArrowUpRight } from "lucide-react";
import { companyInfo } from "@/data/company";
import Button from "@/components/common/Button";
import logoBlue from "@/assets/logos/sealforge-blue.png";
import logoWhite from "@/assets/logos/sealforge-white.png";

const NAV_LINKS = [
  { label: "Home", sublabel: "Overview", href: "/" },
  { label: "Products", sublabel: "Seals, Pumps & Bearings", href: "/products" },
  { label: "About Us", sublabel: "Company & Quality", href: "/about" },
  { label: "Contact", sublabel: "Engineering Support", href: "/contact" },
];

const DARK_HERO_ROUTES = new Set(["/", "/products", "/about", "/about-us", "/contact"]);

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const hasDarkHero = DARK_HERO_ROUTES.has(pathname);
  const useSolidWhiteBar = scrolled || mobileMenuOpen || !hasDarkHero;

  useEffect(() => {
    let ticking = false;
    const updateScroll = () => {
      const y = window.scrollY;
      setScrolled((prev) => {
        if (!prev && y > 36) return true;
        if (prev && y < 12) return false;
        return prev;
      });
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateScroll);
        ticking = true;
      }
    };

    updateScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    const prevBodyTouchAction = document.body.style.touchAction;

    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    document.body.style.touchAction = "none";
    window.__lenis?.stop();

    const mq = window.matchMedia("(min-width: 1024px)");
    const onResize = () => {
      if (mq.matches) setMobileMenuOpen(false);
    };

    const onKeyDown = (e) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };

    mq.addEventListener("change", onResize);
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      document.body.style.touchAction = prevBodyTouchAction;
      window.__lenis?.start();
      mq.removeEventListener("change", onResize);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileMenuOpen]);

  const isActiveLink = (href) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      {/* Only reserve top space on pages without a full-bleed dark hero */}
      {!hasDarkHero && (
        <div
          data-navbar-spacer=""
          className="h-16 sm:h-[68px] w-full shrink-0"
          aria-hidden="true"
        />
      )}

      <header className="fixed top-0 inset-x-0 z-50 w-full">
        <nav
          aria-label="Main navigation"
          className={`w-full h-16 sm:h-[68px] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            useSolidWhiteBar
              ? "bg-white/92 backdrop-blur-md border-b border-slate-200/80 shadow-[0_8px_28px_-12px_rgba(10,17,34,0.14)]"
              : "bg-transparent border-b border-transparent shadow-none"
          }`}
        >
          <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
            {/* Logo: White on transparent dark hero, Blue on white scrolled bar */}
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center shrink-0 transition-opacity duration-200 hover:opacity-90"
            >
              <Image
                src={useSolidWhiteBar ? logoBlue : logoWhite}
                alt="SealForge Engineering logo"
                priority
                className="h-11 sm:h-12 w-auto object-contain"
              />
            </Link>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center gap-1 xl:gap-2">
              {NAV_LINKS.map((link) => {
                const active = isActiveLink(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`relative px-4 py-2 text-sm font-semibold tracking-tight rounded-xl transition-all duration-200 ${
                      useSolidWhiteBar
                        ? active
                          ? "bg-[#253664] text-white shadow-xs"
                          : "text-slate-700 hover:text-[#253664] hover:bg-slate-900/5"
                        : active
                          ? "bg-white/18 text-white ring-1 ring-white/30 shadow-xs"
                          : "text-white/85 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    <span>{link.label}</span>
                    {active && (
                      <span
                        aria-hidden="true"
                        className="absolute bottom-1 left-4 right-4 h-[2.5px] rounded-full bg-bronze-400"
                      />
                    )}
                  </Link>
                );
              })}
            </div>

            {/* Desktop Primary CTA */}
            <div className="hidden lg:flex items-center gap-4">
              <Button
                variant={useSolidWhiteBar ? "primary" : "white"}
                href="/contact#conversation"
              >
                Get a Quote
              </Button>
            </div>

            {/* Mobile Controls */}
            <div className="flex lg:hidden items-center gap-2.5">
              <Link
                href="/contact#conversation"
                onClick={() => setMobileMenuOpen(false)}
                className={`px-3.5 py-1.5 text-xs font-bold rounded-lg transition-colors ${
                  useSolidWhiteBar
                    ? "text-white bg-[#253664] shadow-xs"
                    : "text-[#0a1122] bg-white shadow-xs"
                }`}
              >
                Quote
              </Link>
              <button
                type="button"
                onClick={() => setMobileMenuOpen((open) => !open)}
                className={`relative flex h-10 w-10 items-center justify-center rounded-xl transition-colors duration-200 cursor-pointer ${
                  useSolidWhiteBar
                    ? "text-slate-800 hover:bg-slate-100"
                    : "text-white hover:bg-white/10"
                }`}
                aria-label="Toggle menu"
                aria-expanded={mobileMenuOpen}
              >
                <span className="sr-only">Toggle navigation menu</span>
                <div className="relative h-4 w-5">
                  <span
                    className={`absolute left-0 h-0.5 w-5 rounded-full bg-current transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      mobileMenuOpen ? "top-[7px] rotate-45" : "top-0 rotate-0"
                    }`}
                  />
                  <span
                    className={`absolute left-0 top-[7px] h-0.5 w-5 rounded-full bg-current transition-all duration-200 ${
                      mobileMenuOpen ? "opacity-0 scale-x-50" : "opacity-100 scale-x-100"
                    }`}
                  />
                  <span
                    className={`absolute left-0 h-0.5 w-5 rounded-full bg-current transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      mobileMenuOpen ? "top-[7px] -rotate-45" : "top-[14px] rotate-0"
                    }`}
                  />
                </div>
              </button>
            </div>
          </div>

          {/* Mobile Backdrop Overlay */}
          <div
            aria-hidden="true"
            onClick={() => setMobileMenuOpen(false)}
            className={`fixed inset-0 top-16 sm:top-[68px] z-40 lg:hidden bg-[#070d1c]/65 backdrop-blur-sm transition-opacity duration-300 ease-out ${
              mobileMenuOpen
                ? "opacity-100 pointer-events-auto"
                : "opacity-0 pointer-events-none"
            }`}
          />

          {/* Mobile Floating Navigation Drawer */}
          <div
            aria-hidden={!mobileMenuOpen}
            className={`fixed inset-x-0 top-16 sm:top-[68px] z-50 lg:hidden px-3 pt-2.5 transition-all duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] origin-top ${
              mobileMenuOpen
                ? "opacity-100 translate-y-0 scale-100 pointer-events-auto"
                : "opacity-0 -translate-y-3 scale-[0.98] pointer-events-none"
            }`}
          >
            <div className="mx-auto max-w-lg overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_28px_60px_-15px_rgba(7,13,28,0.34)]">
              {/* Staggered Editorial Navigation Rows */}
              <div className="p-2.5 space-y-1">
                {NAV_LINKS.map((link, idx) => {
                  const active = isActiveLink(link.href);
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      style={{
                        transitionDelay: mobileMenuOpen ? `${idx * 45}ms` : "0ms",
                      }}
                      className={`group flex items-center justify-between gap-4 rounded-2xl px-4 py-3.5 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        mobileMenuOpen
                          ? "opacity-100 translate-y-0"
                          : "opacity-0 -translate-y-2"
                      } ${
                        active
                          ? "bg-[#253664]/[0.06]"
                          : "hover:bg-slate-50"
                      }`}
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <span
                          aria-hidden="true"
                          className={`w-1 h-7 rounded-full shrink-0 transition-all duration-300 ${
                            active
                              ? "bg-bronze-600"
                              : "bg-slate-200 group-hover:bg-[#253664]/40"
                          }`}
                        />
                        <div className="min-w-0">
                          <span
                            className={`block text-base font-bold tracking-tight leading-tight transition-colors ${
                              active
                                ? "text-[#253664]"
                                : "text-slate-900 group-hover:text-[#253664]"
                            }`}
                          >
                            {link.label}
                          </span>
                          <span className="block text-xs text-slate-500 mt-0.5 truncate">
                            {link.sublabel}
                          </span>
                        </div>
                      </div>

                      <span
                        className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-200 group-hover:translate-x-0.5 ${
                          active
                            ? "bg-[#253664] text-bronze-300 shadow-xs"
                            : "bg-slate-100 text-slate-500 group-hover:bg-[#253664]/10 group-hover:text-[#253664]"
                        }`}
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </Link>
                  );
                })}
              </div>

              {/* Action Dock */}
              <div className="border-t border-slate-200/80 bg-slate-50/90 p-3.5 space-y-2.5">
                <Link
                  href="/contact#conversation"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-bold text-white bg-[#253664] hover:bg-[#1c2a4f] rounded-2xl shadow-[0_12px_24px_-10px_rgba(37,54,100,0.45)] transition-colors"
                >
                  <span>Request a Quote</span>
                  <ArrowRight className="w-4 h-4 text-bronze-300" />
                </Link>

                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={`tel:${companyInfo.phone.replace(/\s+/g, "")}`}
                    className="inline-flex items-center justify-center gap-2 px-3 py-2.5 text-xs font-bold text-slate-800 bg-white hover:bg-slate-100 border border-slate-200/80 rounded-xl transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-bronze-600 shrink-0" />
                    <span className="truncate font-mono">{companyInfo.phoneDisplay}</span>
                  </a>
                  <a
                    href={`mailto:${companyInfo.email}`}
                    className="inline-flex items-center justify-center gap-2 px-3 py-2.5 text-xs font-bold text-slate-800 bg-white hover:bg-slate-100 border border-slate-200/80 rounded-xl transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5 text-bronze-600 shrink-0" />
                    <span className="truncate">Email Sales</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </nav>
      </header>
    </>
  );
}
