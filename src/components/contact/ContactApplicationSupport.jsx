"use client";

import { useId, useState } from "react";
import Image from "next/image";
import {
  FlaskConical,
  Gauge,
  Layers,
  Plus,
  RotateCw,
  Thermometer,
  Wrench,
} from "lucide-react";
import Button from "@/components/common/Button";
import Reveal from "@/components/about/Reveal";
import fluidChemistryImg from "@/assets/contact/support/fluid-chemistry.webp";
import operatingTempImg from "@/assets/contact/support/operating-temperature.webp";
import systemPressureImg from "@/assets/contact/support/system-pressure.webp";
import rotationalSpeedImg from "@/assets/contact/support/rotational-speed.webp";
import equipmentConfigImg from "@/assets/contact/support/equipment-configuration.webp";
import materialCompatImg from "@/assets/contact/support/material-compatibility.webp";

const factors = [
  {
    label: "Fluid Chemistry",
    metric: "Corrosives & Slurries",
    desc: "Acids, hydrocarbons, crystal content, abrasive particulates, and polymerizing solutions.",
    Icon: FlaskConical,
    image: fluidChemistryImg,
    layout: "lg:col-span-7",
    sizes: "(min-width: 1024px) 58vw, (min-width: 640px) 50vw, 100vw",
  },
  {
    label: "Operating Temperature",
    metric: "−30°C to +260°C",
    desc: "Cryogenic duties through high-temperature thermal fluids, requiring elastomer or Kalrez O-rings.",
    Icon: Thermometer,
    image: operatingTempImg,
    layout: "lg:col-span-5",
    sizes: "(min-width: 1024px) 42vw, (min-width: 640px) 50vw, 100vw",
  },
  {
    label: "System Pressure",
    metric: "Vacuum to 35 bar",
    desc: "Suction, discharge & barrier fluid pressure ratings engineered to prevent face separation.",
    Icon: Gauge,
    image: systemPressureImg,
    layout: "lg:col-span-5",
    sizes: "(min-width: 1024px) 42vw, (min-width: 640px) 50vw, 100vw",
  },
  {
    label: "Rotational Speed",
    metric: "Up to 3,600+ RPM",
    desc: "Shaft velocity, dynamic runout, and PV limits guiding balanced seal face geometry.",
    Icon: RotateCw,
    image: rotationalSpeedImg,
    layout: "lg:col-span-7",
    sizes: "(min-width: 1024px) 58vw, (min-width: 640px) 50vw, 100vw",
  },
  {
    label: "Equipment Configuration",
    metric: "Pumps & Mixers",
    desc: "Centrifugal pumps, top-entry reactor agitators, positive displacement, or marine stern tubes.",
    Icon: Wrench,
    image: equipmentConfigImg,
    layout: "lg:col-span-6",
    sizes: "(min-width: 640px) 50vw, 100vw",
  },
  {
    label: "Material Compatibility",
    metric: "SSiC / TC / Hastelloy",
    desc: "Silicon Carbide, Tungsten Carbide, Carbon Graphite, 316L SS, Hastelloy C, and PTFE.",
    Icon: Layers,
    image: materialCompatImg,
    layout: "lg:col-span-6",
    sizes: "(min-width: 640px) 50vw, 100vw",
  },
];

function FactorTile({ factor }) {
  const { label, metric, desc, Icon, image, layout, sizes } = factor;
  const detailsId = useId();
  const [isHovered, setIsHovered] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const open = isHovered || isExpanded;

  function toggleDetails() {
    setIsExpanded(!open);
    setIsHovered(false);
  }

  return (
    <article
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setIsHovered(true);
      }}
      onPointerLeave={() => setIsHovered(false)}
      className={`relative isolate flex min-h-[15rem] min-w-0 flex-col justify-end overflow-hidden rounded-[1.5rem] bg-brand-950 text-white sm:min-h-[17rem] lg:min-h-[19rem] ${layout}`}
    >
      {/* Artwork layer. The icon treatment also works before images are added. */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 -z-20 motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-out ${
          open ? "motion-safe:scale-105" : ""
        }`}
      >
        {image ? (
          <Image
            src={image}
            alt=""
            fill
            loading="lazy"
            sizes={sizes}
            className="object-cover object-center"
          />
        ) : (
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_78%_22%,#384d67_0%,#182b43_36%,#0b1728_76%)]">
            <Icon
              strokeWidth={0.8}
              className="absolute right-[12%] top-[12%] h-28 w-28 -rotate-12 text-steel-200/30 sm:h-36 sm:w-36 lg:h-44 lg:w-44"
            />
          </div>
        )}
      </div>

      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-brand-950 via-brand-950/55 to-brand-950/5 motion-safe:transition-opacity motion-safe:duration-300 ${
          open ? "opacity-100" : "opacity-85"
        }`}
      />

      <button
        type="button"
        aria-label={`${open ? "Hide" : "Show"} details for ${label}`}
        aria-expanded={open}
        aria-controls={detailsId}
        onClick={toggleDetails}
        onKeyDown={(event) => {
          if (event.key === "Escape" && open) {
            setIsExpanded(false);
            setIsHovered(false);
          }
        }}
        className="absolute inset-0 z-10 flex items-start justify-end rounded-[inherit] p-4 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-bronze-300 sm:p-5"
      >
        <span
          aria-hidden="true"
          className={`flex h-11 w-11 items-center justify-center rounded-full border motion-safe:transition-colors motion-safe:duration-300 ${
            open
              ? "border-bronze-300 bg-bronze-300 text-brand-950"
              : "border-white/30 bg-brand-950/70 text-white"
          }`}
        >
          <Plus
            className={`h-5 w-5 motion-safe:transition-transform motion-safe:duration-300 ${
              open ? "rotate-45" : ""
            }`}
          />
        </span>
      </button>

      <div className="relative px-5 pb-5 pt-20 sm:px-6 sm:pb-6 lg:px-8 lg:pb-8">
        <span aria-hidden="true" className="mb-3 block h-0.5 w-8 bg-bronze-400" />

        <h3 className="text-xl font-semibold leading-tight tracking-tight sm:text-2xl lg:text-3xl">
          {label}
        </h3>

        <div
          id={detailsId}
          aria-hidden={!open}
          className={`grid motion-safe:transition-[grid-template-rows,opacity] motion-safe:duration-300 motion-safe:ease-out ${
            open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="min-h-0 overflow-hidden">
            <p className="mt-3 text-sm font-semibold text-bronze-300">
              {metric}
            </p>
            <p className="mt-1.5 max-w-md text-sm leading-6 text-steel-100 sm:text-base sm:leading-7">
              {desc}
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function ContactApplicationSupport() {
  return (
    <section
      aria-labelledby="application-support-title"
      className="border-b border-slate-200 bg-white py-14 sm:py-18 lg:py-22"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-bold tracking-widest uppercase text-bronze-600">
              <span className="w-1.5 h-1.5 rounded-full bg-bronze-600" />
              <span>Application Support</span>
            </div>

            <h2
              id="application-support-title"
              className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.1] tracking-tight text-brand-950"
            >
              Every application has{" "}
              <span className="text-bronze-600">different operating conditions.</span>
            </h2>
          </div>

          <div className="max-w-md space-y-4">
            <p className="text-sm sm:text-base leading-relaxed text-slate-600">
              Fluid chemistry, temperature, pressure, speed, and material
              compatibility all shape the right seal or pump configuration. Share
              what you have—our engineers will help narrow it down.
            </p>
            <Button variant="primary" href="/contact#conversation">
              Talk to Our Engineers
            </Button>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-12 lg:gap-5">
            {factors.map((factor) => (
              <FactorTile key={factor.label} factor={factor} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}