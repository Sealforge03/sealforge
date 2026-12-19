"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/about/Reveal";
import Button from "@/components/common/Button";
import { ArrowUpRight } from "lucide-react";
import sealingComponentsImg from "@/assets/home/precision-sealing-components.webp";
import elastomerComponentsImg from "@/assets/home/industrial-elastomer-components.webp";
import pumpManufacturingImg from "@/assets/home/industrial-pump-manufacturing.webp";
import engineeringInspectionImg from "@/assets/home/precision-engineering-inspection.webp";

const materialPillars = [
  {
    id: "faces",
    code: "01",
    title: "Sealing Faces",
    badge: "Tribology",
    note: "Matched hard-face and carbon-graphite pairs engineered for dry-run resilience and abrasive slurries.",
    image: sealingComponentsImg,
    imageAlt: "Precision machined silicon carbide and metal sealing faces",
    specs: [
      { label: "SSiC vs. SSiC", val: "Slurries & Acids" },
      { label: "Carbon vs. SiC", val: "Water & Oils" },
      { label: "Tungsten Carbide", val: "High Shock Duty" },
    ],
  },
  {
    id: "elastomers",
    code: "02",
    title: "Elastomers",
    badge: "-50 °C to +300 °C",
    note: "Secondary O-rings and PTFE bellows selected by chemical concentration, vapor pressure, and thermal cycling.",
    image: elastomerComponentsImg,
    imageAlt: "Chemical compatibility testing for industrial elastomers",
    specs: [
      { label: "NBR / EPDM", val: "Up to 150 °C" },
      { label: "FKM (Viton®)", val: "Up to 200 °C" },
      { label: "PTFE & FFKM", val: "Boiling Acids" },
    ],
  },
  {
    id: "pumps",
    code: "03",
    title: "Pump Alloys & Liners",
    badge: "Up to 230 °C",
    note: "Corrosion-barrier wetted assemblies spanning SS316, Hastelloy, solid polymers, and fluoropolymer liners.",
    image: pumpManufacturingImg,
    imageAlt: "Industrial stainless steel and polymer-lined pump fabrication",
    specs: [
      { label: "CF8M (AISI 316)", val: "General Process" },
      { label: "PP / GFRPP / UHMWPE", val: "Metal-Free Acids" },
      { label: "PVDF / FEP / PFA", val: "Armoured Liners" },
    ],
  },
  {
    id: "standards",
    code: "04",
    title: "Design Standards",
    badge: "Global Fit",
    note: "Dimensional interchangeability across DIN, EN, ISO, and ANSI rotating-equipment envelopes.",
    image: engineeringInspectionImg,
    imageAlt: "Precision metrology inspection and engineering blueprints",
    specs: [
      { label: "EN 12756", val: "Seal Cavities" },
      { label: "ISO 5199 / 2858", val: "Process Pumps" },
      { label: "ANSI B73.1", val: "Class 150 Flanges" },
    ],
  },
];

export default function MaterialsSection() {
  const [activeId, setActiveId] = useState(materialPillars[0].id);

  return (
    <section
      id="materials"
      className="py-14 sm:py-18 lg:py-22 bg-white border-b border-slate-200 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 sm:mb-10">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-mono font-bold tracking-widest uppercase text-bronze-600">
                <span className="w-1.5 h-1.5 rounded-full bg-bronze-600" />
                <span>Material Science &amp; Standards</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-950 uppercase tracking-tight leading-[1.08]">
                Matched to real{" "}
                <span className="text-bronze-600">operating conditions.</span>
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                Right-first-time compatibility across sealing faces, elastomers,
                pump metallurgies, and international standards.
              </p>
            </div>

            <div className="shrink-0">
              <Button variant="primary" href="/products#materials">
                View Material Guide
              </Button>
            </div>
          </div>
        </Reveal>

        {/* Desktop: Interactive Horizontal Expanding Showcase */}
        <Reveal delay={80}>
          <div className="hidden lg:flex gap-4 h-[500px] items-stretch">
            {materialPillars.map((pillar) => {
              const isActive = pillar.id === activeId;
              return (
                <div
                  key={pillar.id}
                  role="button"
                  tabIndex={0}
                  aria-expanded={isActive}
                  onMouseEnter={() => setActiveId(pillar.id)}
                  onFocus={() => setActiveId(pillar.id)}
                  onClick={() => setActiveId(pillar.id)}
                  className={`group relative overflow-hidden rounded-3xl bg-[#070d1c] border transition-[flex,border-color,box-shadow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#253664] will-change-[flex] ${
                    isActive
                      ? "flex-[2.6] border-[#253664]/40 shadow-[0_24px_60px_-20px_rgba(10,17,34,0.42)]"
                      : "flex-[0.85] border-slate-200/80 shadow-[0_12px_30px_-18px_rgba(10,17,34,0.28)]"
                  }`}
                >
                  {/* Full-Bleed Image */}
                  <Image
                    src={pillar.image}
                    alt={pillar.imageAlt}
                    fill
                    loading="lazy"
                    sizes="(min-width: 1024px) 45vw, 100vw"
                    className={`object-cover object-center transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isActive
                        ? "scale-100 brightness-95 contrast-105"
                        : "scale-105 brightness-60 saturate-75"
                    }`}
                  />

                  {/* Depth Scrim */}
                  <div
                    aria-hidden="true"
                    className={`absolute inset-0 transition-opacity duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isActive
                        ? "bg-gradient-to-b from-[#070d1c]/60 via-[#070d1c]/15 to-[#070d1c]/85"
                        : "bg-gradient-to-b from-[#070d1c]/70 via-[#070d1c]/55 to-[#070d1c]/95"
                    }`}
                  />

                  {/* Top Bar */}
                  <div className="relative z-10 flex items-center justify-between p-5">
                    <span
                      className={`inline-flex items-center gap-2 rounded-full px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest backdrop-blur-md border transition-colors duration-500 ${
                        isActive
                          ? "bg-[#253664]/85 border-white/20 text-bronze-300"
                          : "bg-[#070d1c]/70 border-white/15 text-white/80"
                      }`}
                    >
                      <span>{pillar.code}</span>
                      <span
                        className={`inline-flex items-center gap-2 overflow-hidden whitespace-nowrap transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isActive ? "max-w-[180px] opacity-100" : "max-w-0 opacity-0"
                        }`}
                      >
                        <span className="text-white/40">·</span>
                        <span className="text-white">{pillar.badge}</span>
                      </span>
                    </span>

                    <Link
                      href="/products#materials"
                      aria-label={`Explore ${pillar.title}`}
                      tabIndex={isActive ? 0 : -1}
                      onClick={(e) => e.stopPropagation()}
                      className={`flex h-9 w-9 items-center justify-center rounded-full bg-white text-brand-950 shadow-sm transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-105 ${
                        isActive
                          ? "opacity-100 scale-100 delay-150"
                          : "opacity-0 scale-75 pointer-events-none"
                      }`}
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>

                  {/* Expanded Spec Tray (kept mounted for smooth open & close) */}
                  <div
                    aria-hidden={!isActive}
                    className={`absolute inset-x-4 bottom-4 z-10 rounded-2xl bg-white/95 backdrop-blur-md p-5 shadow-xl border border-white/90 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isActive
                        ? "opacity-100 translate-y-0 scale-100 delay-150 pointer-events-auto"
                        : "opacity-0 translate-y-5 scale-[0.97] delay-0 pointer-events-none"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4 pb-3 border-b border-slate-200/80">
                      <div>
                        <h3 className="text-xl font-bold text-brand-950 tracking-tight">
                          {pillar.title}
                        </h3>
                        <p className="mt-1 text-xs text-slate-600 leading-relaxed max-w-md">
                          {pillar.note}
                        </p>
                      </div>
                      <span className="mt-1.5 h-2.5 w-2.5 rounded-full bg-bronze-500 shrink-0" />
                    </div>

                    <dl className="mt-3 grid grid-cols-3 gap-2.5">
                      {pillar.specs.map((sp) => (
                        <div
                          key={sp.label}
                          className="rounded-xl bg-slate-50 border border-slate-200/80 px-3 py-2.5"
                        >
                          <dt className="text-[11px] font-bold text-brand-950 truncate">
                            {sp.label}
                          </dt>
                          <dd className="mt-0.5 font-mono text-[11px] font-semibold text-bronze-700 truncate">
                            {sp.val}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>

                  {/* Collapsed Title Overlay (kept mounted for smooth open & close) */}
                  <div
                    aria-hidden={isActive}
                    className={`absolute inset-x-0 bottom-0 z-10 p-5 transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isActive
                        ? "opacity-0 translate-y-3 delay-0 pointer-events-none"
                        : "opacity-100 translate-y-0 delay-200"
                    }`}
                  >
                    <span className="block font-mono text-[10px] font-bold uppercase tracking-widest text-bronze-300">
                      {pillar.badge}
                    </span>
                    <h3 className="mt-1 text-lg font-bold text-white tracking-tight leading-snug">
                      {pillar.title}
                    </h3>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>

        {/* Mobile & Tablet: Clean 1-col / 2-col Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 lg:hidden">
          {materialPillars.map((pillar, idx) => (
            <Reveal key={pillar.id} delay={idx * 60} className="h-full">
              <Link
                href="/products#materials"
                className="group relative flex flex-col justify-between min-h-[360px] rounded-3xl overflow-hidden bg-[#070d1c] border border-slate-200/80 shadow-[0_16px_40px_-20px_rgba(10,17,34,0.35)]"
              >
                <Image
                  src={pillar.image}
                  alt={pillar.imageAlt}
                  fill
                  loading="lazy"
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105 brightness-90 contrast-105"
                />

                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-b from-[#070d1c]/65 via-[#070d1c]/15 to-[#070d1c]/85"
                />

                <div className="relative z-10 flex items-center justify-between p-4">
                  <span className="px-2.5 py-1 rounded-full bg-[#253664]/85 backdrop-blur-md border border-white/15 text-[10px] font-mono font-bold uppercase tracking-wider text-bronze-300">
                    {pillar.code} · {pillar.badge}
                  </span>
                  <span className="w-8 h-8 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-white flex items-center justify-center">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>

                <div className="relative z-10 m-3 mt-auto rounded-2xl bg-white/95 backdrop-blur-md p-4 shadow-lg border border-white/80">
                  <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-200/80">
                    <h3 className="text-base font-extrabold text-brand-950 tracking-tight">
                      {pillar.title}
                    </h3>
                    <span className="w-2 h-2 rounded-full bg-bronze-500 shrink-0" />
                  </div>

                  <dl className="mt-1 divide-y divide-slate-200/70">
                    {pillar.specs.map((sp) => (
                      <div
                        key={sp.label}
                        className="flex items-baseline justify-between gap-2 py-1.5 text-xs"
                      >
                        <dt className="font-semibold text-slate-800">{sp.label}</dt>
                        <dd className="font-mono text-[11px] font-bold text-brand-700 text-right shrink-0">
                          {sp.val}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
