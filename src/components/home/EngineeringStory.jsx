"use client";

import React, { useState } from "react";
import Image from "next/image";
import Reveal from "@/components/about/Reveal";
import dutyAnalysisImg from "@/assets/home/duty-analysis-industrial-engineering.webp";
import compatibilityAnalysisImg from "@/assets/home/engineering-compatibility-analysis.webp";
import precisionManufacturingImg from "@/assets/home/precision-manufacturing-engineering.webp";
import qualityDispatchImg from "@/assets/home/industrial-quality-dispatch.webp";

const steps = [
  {
    step: "01",
    phase: "Operating Duty Review",
    title: "Duty Analysis & Fluid Review",
    short: "Duty Review",
    description:
      "You provide the fluid chemistry, operating temperature, suction/discharge pressure, shaft speed, and solids concentration. We evaluate vapour pressure margins to prevent face flashing.",
    image: dutyAnalysisImg,
    parameters: "Fluid Chemistry • Suction/Discharge Head • Operating Temp • Shaft RPM",
  },
  {
    step: "02",
    phase: "Engineering Selection",
    title: "Compatibility & Engineering Match",
    short: "Tribology Match",
    description:
      "Our engineers cross-reference face combinations (SSiC, Carbon, TC), elastomer grades (FKM, EPDM, FFKM), casing metallurgies, or cutlass clearances to eliminate premature failure risks.",
    image: compatibilityAnalysisImg,
    parameters: "Face Hardness • PV (Pressure-Velocity) Limits • Chemical Swell Rating • Flush Geometry",
  },
  {
    step: "03",
    phase: "Precision Fabrication",
    title: "Precision Manufacturing & Fit",
    short: "Manufacturing",
    description:
      "Built in our Mumbai facility to exact drawings, standard metric/imperial dimensions (EN 12756, ISO 5199, ANSI B73.1), or engineered-to-order retrofit specifications.",
    image: precisionManufacturingImg,
    parameters: "EN 12756 Tolerances • Precision Lapping • Dynamic Balancing • Flange Alignment",
  },
  {
    step: "04",
    phase: "Quality Dispatch",
    title: "Dispatch & Application Support",
    short: "Dispatch & Support",
    description:
      "Delivered ready-to-install with complete technical documentation, mill test certificates, installation guidelines, and direct engineering backup for commissioning.",
    image: qualityDispatchImg,
    parameters: "100% Quality Checked • Installation Sheets • Serial Traceability • Ongoing Backup",
  },
];

export default function EngineeringStory() {
  const [active, setActive] = useState(0);
  const current = steps[active];

  return (
    <section className="relative bg-slate-50 border-b border-slate-200 py-14 sm:py-18 lg:py-22 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-12">
        {/* Header */}
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-mono font-bold tracking-wider uppercase text-bronze-600">
                <span className="w-1.5 h-1.5 rounded-full bg-bronze-600" />
                <span>HOW WE WORK — APPLICATION-FIRST SELECTION</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-950 uppercase leading-[1.08]">
                SELECTION STARTS WITH<br />
                <span className="text-bronze-700">YOUR OPERATING DUTY.</span>
              </h2>
            </div>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-md font-normal">
              We do not sell rotating equipment &quot;off a generic shelf.&quot; Our application engineers analyze your operating parameters to ensure first-time-right fit and extended MTBM (Mean Time Between Maintenance).
            </p>
          </div>
        </Reveal>

        {/* Sleek Split Process: Interactive Step List + Live Photo Stage */}
        <Reveal delay={100}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-stretch">
            {/* Left: Clean Interactive Step List */}
            <div className="lg:col-span-6 flex flex-col justify-center space-y-3">
              {steps.map((st, i) => {
                const on = i === active;
                const paramList = st.parameters.split(" • ");
                return (
                  <button
                    key={st.step}
                    type="button"
                    onClick={() => setActive(i)}
                    onMouseEnter={() => setActive(i)}
                    aria-expanded={on}
                    className={`group w-full text-left rounded-2xl border p-4 sm:p-5 transition-all duration-300 cursor-pointer ${
                      on
                        ? "bg-white border-[#253664]/30 shadow-[0_18px_40px_-18px_rgba(37,54,100,0.22)] ring-1 ring-[#253664]/10"
                        : "bg-white/60 border-slate-200/80 hover:bg-white hover:border-slate-300"
                    }`}
                  >
                    <div className="flex items-start gap-3.5 sm:gap-4">
                      {/* Step Number Badge */}
                      <span
                        className={`inline-flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl font-mono text-xs sm:text-sm font-bold transition-colors duration-300 ${
                          on
                            ? "bg-[#253664] text-bronze-300 shadow-xs"
                            : "bg-slate-100 text-slate-500 group-hover:bg-slate-200/70 group-hover:text-brand-950"
                        }`}
                      >
                        {st.step}
                      </span>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-widest transition-colors ${
                              on ? "text-bronze-600" : "text-slate-400"
                            }`}
                          >
                            {st.phase}
                          </span>
                          <span
                            aria-hidden="true"
                            className={`h-2 w-2 rounded-full shrink-0 transition-colors duration-300 ${
                              on ? "bg-bronze-500" : "bg-slate-200 group-hover:bg-slate-300"
                            }`}
                          />
                        </div>

                        <h3
                          className={`mt-0.5 text-base sm:text-lg font-bold tracking-tight transition-colors ${
                            on ? "text-brand-950" : "text-slate-700 group-hover:text-brand-950"
                          }`}
                        >
                          {st.title}
                        </h3>

                        {/* Smooth CSS Accordion Reveal for Active Step */}
                        <div
                          className={`grid transition-[grid-template-rows,opacity] duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                            on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                          }`}
                        >
                          <div className="overflow-hidden">
                            <p className="mt-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                              {st.description}
                            </p>
                            <div className="mt-3 flex flex-wrap gap-1.5">
                              {paramList.map((param) => (
                                <span
                                  key={param}
                                  className="inline-flex items-center rounded-lg bg-slate-100 border border-slate-200/80 px-2.5 py-1 text-[10px] sm:text-[11px] font-mono font-medium text-slate-700"
                                >
                                  {param}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right: Crisp Photographic Stage */}
            <div className="lg:col-span-6">
              <div className="relative h-72 sm:h-96 lg:h-full lg:min-h-[460px] w-full overflow-hidden rounded-3xl bg-slate-950 shadow-[0_24px_54px_-20px_rgba(10,17,34,0.28)]">
                {steps.map((st, i) => (
                  <div
                    key={st.step}
                    aria-hidden={i !== active}
                    className={`absolute inset-0 transition-all duration-700 ease-out motion-reduce:transition-none ${
                      i === active
                        ? "opacity-100 scale-100"
                        : "opacity-0 scale-105 pointer-events-none"
                    }`}
                  >
                    <Image
                      src={st.image}
                      alt={`${st.title} — SealForge ${st.phase}`}
                      fill
                      loading="lazy"
                      sizes="(max-width: 1024px) 100vw, 620px"
                      className="object-cover object-center"
                    />
                  </div>
                ))}

                {/* Bottom Readability Gradient */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#070d1c]/90 via-[#070d1c]/35 to-transparent"
                />

                {/* Top-left Active Stage Pill */}
                <div className="absolute top-4 left-4 sm:top-5 sm:left-5">
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#070d1c]/70 backdrop-blur-md border border-white/15 px-3.5 py-1.5 text-[11px] font-mono font-bold uppercase tracking-wider text-white">
                    <span className="h-1.5 w-1.5 rounded-full bg-bronze-400" />
                    STEP {current.step} · {current.short}
                  </span>
                </div>

                {/* Bottom Caption */}
                <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-bronze-300 block">
                    {current.phase}
                  </span>
                  <p className="mt-1 text-base sm:text-xl font-bold uppercase tracking-tight text-white leading-snug">
                    {current.title}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
