"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Button from "@/components/common/Button";
import Reveal from "@/components/about/Reveal";
import { Activity, Anchor, ArrowRight, Check, Disc } from "lucide-react";
import mechanicalSealsImg from "@/assets/mechenical-seals-main.webp";
import pumpsImg from "@/assets/pumps-main.webp";
import cutlassBearingImg from "@/assets/cutlass-bearing-main.webp";

const divisions = [
  {
    id: "01",
    categoryId: "mechanical-seals",
    family: "Division 01",
    title: "Mechanical Seals",
    tag: "EN 12756 Standards",
    Icon: Disc,
    image: mechanicalSealsImg,
    imageAlt: "SealForge Precision Mechanical Seal",
    summary: "Balanced, unbalanced, PTFE bellows & OEM replacement seals",
    desc: "Sealing solutions for pumps and rotating equipment across demanding chemical, boiler feed, water, and severe process duties.",
    metrics: [
      { label: "Series", value: "7 Series (SF-B to SF-G)" },
      { label: "Pressure / Temp", value: "Up to 25 bar · -20°C to +200°C" },
    ],
    features: [
      "SSiC, Carbon, Tungsten Carbide & PTFE bellows faces",
      "Direct Grundfos (HQQE, BQQE) and MG1 / John Crane interchange",
      "Custom shaft sizes & non-standard gland retrofits",
    ],
    link: "/products?category=mechanical-seals",
    buttonText: "Explore Mechanical Seals",
  },
  {
    id: "02",
    categoryId: "industrial-pumps",
    family: "Division 02",
    title: "Industrial Pumps",
    tag: "ISO 5199 / ANSI B73.1",
    Icon: Activity,
    image: pumpsImg,
    imageAlt: "SealForge Industrial Overhung Centrifugal Pump",
    summary: "Metallic, solid polymer & fluoropolymer-lined overhung pumps",
    desc: "Non-API overhung centrifugal pumps engineered for aggressive acids, corrosive chemicals, industrial water, and abrasive slurries.",
    metrics: [
      { label: "Capacity / Head", value: "Up to 600 m³/hr · 160 m head" },
      { label: "Wetted Builds", value: "SS316, Hastelloy, PP, PVDF, PFA" },
    ],
    features: [
      "Open, semi-open & closed impellers in metallic & polymer builds",
      "Heavy-duty fluoropolymer-lined (PVDF / FEP / PFA) up to 230°C",
      "Built for reliable mechanical seal compatibility",
    ],
    link: "/products?category=industrial-pumps",
    buttonText: "Explore Industrial Pumps",
  },
  {
    id: "03",
    categoryId: "cutlass-bearings",
    family: "Division 03",
    title: "Cutlass Bearings",
    tag: "Water-Lubricated",
    Icon: Anchor,
    image: cutlassBearingImg,
    imageAlt: "SealForge Water-Lubricated Cutlass Bearing",
    summary: "Fluted rubber sleeve & flanged bearings (25 mm – 400 mm)",
    desc: "Water-lubricated sleeve bearings for marine propulsion, stern tubes, vertical turbine pumps, hydro turbines, and dredging.",
    metrics: [
      { label: "Shaft Range", value: "25 mm – 400 mm + custom" },
      { label: "Shell Options", value: "Brass, Bronze, SS, Composite" },
    ],
    features: [
      "Resilient fluted, spiral, circular & polygon elastomer profiles",
      "Zero oil leakage with continuous hydrodynamic debris flushing",
      "Custom outer diameters, lengths & flanged configurations",
    ],
    link: "/products?category=cutlass-bearings",
    buttonText: "Explore Cutlass Bearings",
  },
];

export default function ProductDivisionGuide({ onSelectDivision }) {
  const [activeId, setActiveId] = useState(divisions[0].id);
  const active = divisions.find((d) => d.id === activeId) || divisions[0];
  const ActiveIcon = active.Icon;

  return (
    <section className="relative overflow-hidden border-b border-slate-200 bg-white py-14 sm:py-18 lg:py-22">
      <div
        className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 h-[480px] w-[480px] bg-[radial-gradient(ellipse_at_center,rgba(37,54,100,0.05),transparent_70%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
        {/* Section Header */}
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-bold tracking-widest uppercase text-bronze-600">
              <span className="w-1.5 h-1.5 rounded-full bg-bronze-600" />
              <span>Not Sure Which Line Fits?</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-brand-950 leading-[1.1]">
              Still deciding?{" "}
              <span className="text-bronze-600">Compare our divisions.</span>
            </h2>
          </div>

          <p className="max-w-md text-sm sm:text-base text-slate-600 leading-relaxed">
            Compare our three core engineering lines below to filter straight to
            the right product family, or reach out for custom selection support.
          </p>
        </Reveal>

        {/* Interactive Split Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left: Interactive Division Selector Cards */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-3.5">
            <div
              className="space-y-3.5"
              role="tablist"
              aria-label="SealForge product divisions"
            >
              {divisions.map((div) => {
                const isSelected = div.id === activeId;
                const Icon = div.Icon;
                return (
                  <button
                    key={div.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveId(div.id)}
                    className={`group relative w-full text-left rounded-2xl border p-4 sm:p-5 transition-all duration-250 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#253664] ${
                      isSelected
                        ? "border-[#253664] bg-[#253664] text-white shadow-[0_16px_36px_-16px_rgba(37,54,100,0.55)]"
                        : "border-slate-200/90 bg-slate-50/70 text-brand-950 hover:border-[#253664]/40 hover:bg-white"
                    }`}
                  >
                    <div className="flex items-start gap-3.5 sm:gap-4">
                      <span
                        className={`flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-xl transition-colors ${
                          isSelected
                            ? "bg-white/12 text-bronze-300"
                            : "bg-white border border-slate-200/90 text-[#253664] group-hover:border-[#253664]/30"
                        }`}
                      >
                        <Icon className="h-5 w-5" strokeWidth={1.8} />
                      </span>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`font-mono text-[10px] font-bold uppercase tracking-widest ${
                              isSelected ? "text-bronze-300" : "text-bronze-700"
                            }`}
                          >
                            {div.family} · {div.tag}
                          </span>
                          <ArrowRight
                            aria-hidden="true"
                            className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                              isSelected
                                ? "text-bronze-300 translate-x-0.5"
                                : "text-slate-400 group-hover:text-[#253664] group-hover:translate-x-0.5"
                            }`}
                          />
                        </div>

                        <h3 className="mt-1 text-base sm:text-lg font-bold tracking-tight">
                          {div.title}
                        </h3>

                        <p
                          className={`mt-1 text-xs sm:text-sm leading-relaxed ${
                            isSelected ? "text-steel-200" : "text-slate-600"
                          }`}
                        >
                          {div.summary}
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Bottom Prompt to Jump to Contact Form */}
            <div className="rounded-2xl border border-slate-200/80 bg-slate-50/80 px-4 sm:px-5 py-3.5 flex flex-wrap items-center justify-between gap-2.5">
              <span className="text-xs sm:text-sm font-medium text-slate-600">
                Have a part number or pump model?
              </span>
              <Link
                href="/contact#conversation"
                className="shrink-0 font-mono text-xs font-bold uppercase tracking-wider text-[#253664] hover:text-bronze-700 underline decoration-bronze-500 underline-offset-4 transition-colors"
              >
                Ask an engineer
              </Link>
            </div>
          </div>

          {/* Right: Live Dark-Navy Technical Showcase Panel */}
          <div className="lg:col-span-7">
            <div
              key={active.id}
              role="tabpanel"
              className="relative isolate flex h-full flex-col justify-between overflow-hidden rounded-3xl bg-brand-950 p-5 sm:p-8 lg:p-10 text-white shadow-[0_24px_60px_-24px_rgba(10,17,34,0.45)]"
            >
              <div
                aria-hidden="true"
                className="bg-grid-pattern absolute inset-0 -z-10 opacity-[0.07]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 -z-10 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(182,129,42,0.22)_0%,rgba(37,54,100,0.2)_45%,transparent_72%)] blur-2xl"
              />

              {/* Top: Division Info + Cutout Product Visual */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
                <div className="sm:col-span-7 space-y-3">
                  <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-bronze-300">
                    <ActiveIcon className="h-3.5 w-3.5" />
                    <span>{active.tag}</span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                    {active.title}
                  </h3>

                  <p className="text-sm leading-relaxed text-steel-200">
                    {active.desc}
                  </p>
                </div>

                <div className="sm:col-span-5 relative h-40 sm:h-48 w-full flex items-center justify-center">
                  <Image
                    src={active.image}
                    alt={active.imageAlt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 640px) 80vw, 280px"
                    className="object-contain drop-shadow-[0_18px_32px_rgba(0,0,0,0.75)]"
                  />
                </div>
              </div>

              {/* Middle: 2-Column Key Metrics + Feature Checklist */}
              <div className="mt-6 space-y-5 border-t border-white/10 pt-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {active.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3"
                    >
                      <span className="block font-mono text-[10px] font-bold uppercase tracking-widest text-bronze-300">
                        {metric.label}
                      </span>
                      <span className="mt-1 block text-xs sm:text-sm font-semibold text-white">
                        {metric.value}
                      </span>
                    </div>
                  ))}
                </div>

                <ul className="space-y-2.5">
                  {active.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-steel-200"
                    >
                      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-bronze-500/20 text-bronze-300">
                        <Check className="h-2.5 w-2.5 stroke-[3]" />
                      </span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bottom Actions */}
              <div className="mt-7 flex flex-wrap items-center gap-3.5 border-t border-white/10 pt-6">
                {onSelectDivision ? (
                  <Button
                    variant="primary"
                    onClick={() => onSelectDivision(active.categoryId)}
                  >
                    {active.buttonText}
                  </Button>
                ) : (
                  <Button variant="primary" href={active.link}>
                    {active.buttonText}
                  </Button>
                )}
                <Button variant="white" href="/contact#conversation">
                  Enquire About {active.title}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
