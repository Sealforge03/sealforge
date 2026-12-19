"use client";

import { useEffect, useRef, useState } from "react";
import { Oswald, Source_Sans_3 } from "next/font/google";
import Reveal from "@/components/about/Reveal";

const oswald = Oswald({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const testimonials = [
  {
    sector: "Chemical Processing",
    product: "SF-B Balanced Seal",
    quote:
      "We were replacing imported seals every four months on hot solvent transfer pumps. SealForge reviewed our vapour margin and supplied SF-B seals in SSiC/FKM—running leak-free for over a year.",
    author: "Senior Maintenance Engineer",
    location: "Ankleshwar, Gujarat",
  },
  {
    sector: "Marine & Offshore",
    product: "Cutlass Sleeve Bearing",
    featured: true,
    quote:
      "Silt-heavy harbour water was wearing down our stern-tube sleeves. SealForge machined custom-clearance fluted bearings in brass with fast turnaround, keeping our dry-dock schedule on track.",
    author: "Chief Marine Superintendent",
    location: "Mumbai Harbour Fleet",
  },
  {
    sector: "Power & Boiler Feed",
    product: "SF-G OEM Replacement",
    quote:
      "Sourcing drop-in replacements for multi-stage vertical booster pumps used to mean long OEM lead times. SealForge’s SF-G series matched the envelope directly and passed hydro-testing on the first install.",
    author: "Utility & Boiler Plant Lead",
    location: "Pune, Maharashtra",
  },
];

// Clone last & first slide for seamless infinite wraparound on mobile & tablet
const extendedSlides = [
  testimonials[testimonials.length - 1],
  ...testimonials,
  testimonials[0],
];

function TestimonialCard({ item }) {
  const isFeatured = Boolean(item.featured);

  return (
    <article
      className={`group relative flex h-full flex-col justify-between rounded-lg border p-6 sm:p-7 select-none ${
        isFeatured
          ? "border-[#253664] bg-gradient-to-br from-[#081226] via-[#122246] to-[#253664] text-white shadow-[0_24px_56px_-22px_rgba(10,22,46,0.45)]"
          : "border-steel-200 bg-white text-brand-950"
      }`}
    >
      {/* Top-Right Bronze L-Shaped Engineering Bracket */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute right-3 top-3 h-5 w-5 rounded-tr-[2px] border-r-2 border-t-2 motion-safe:transition-[width,height] motion-safe:duration-300 motion-safe:ease-out group-hover:h-7 group-hover:w-7 ${
          isFeatured ? "border-bronze-400" : "border-bronze-500"
        }`}
      />

      {/* Top: Sector + Focal Quote */}
      <div className="space-y-4">
        <p
          className={`pr-8 text-xs font-mono font-bold uppercase tracking-widest ${
            isFeatured ? "text-bronze-300" : "text-bronze-700"
          }`}
        >
          {item.sector}
        </p>

        <blockquote
          className={`text-base sm:text-[17px] leading-relaxed font-normal ${
            isFeatured ? "text-slate-100" : "text-brand-950"
          }`}
        >
          &ldquo;{item.quote}&rdquo;
        </blockquote>
      </div>

      {/* Bottom: Author, Location & Product below thin divider */}
      <div
        className={`mt-7 border-t pt-4 space-y-1.5 ${
          isFeatured ? "border-white/15" : "border-steel-200"
        }`}
      >
        <p
          className={`${oswald.className} text-base font-semibold tracking-tight ${
            isFeatured ? "text-white" : "text-brand-950"
          }`}
        >
          {item.author}
        </p>
        <p
          className={`text-sm leading-snug ${
            isFeatured ? "text-slate-300" : "text-steel-600"
          }`}
        >
          {item.location}
        </p>
        <p
          className={`text-xs font-semibold uppercase tracking-wider pt-0.5 ${
            isFeatured ? "text-bronze-300" : "text-bronze-700"
          }`}
        >
          {item.product}
        </p>
      </div>
    </article>
  );
}

export default function TestimonialsSection() {
  const [trackIndex, setTrackIndex] = useState(1);
  const [animate, setAnimate] = useState(true);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const dragStartX = useRef(0);
  const pointerActive = useRef(false);

  const realIndex =
    (trackIndex - 1 + testimonials.length) % testimonials.length;

  // Auto-advance every 3.8s on mobile/tablet unless user is dragging or prefers reduced motion
  useEffect(() => {
    if (isDragging) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      setAnimate(true);
      setTrackIndex((prev) =>
        prev >= extendedSlides.length - 1 ? prev : prev + 1,
      );
    }, 3800);

    return () => window.clearInterval(timer);
  }, [isDragging, trackIndex]);

  // Seamless jump when hitting cloned edge slides
  const handleTransitionEnd = () => {
    if (trackIndex === extendedSlides.length - 1) {
      setAnimate(false);
      setTrackIndex(1);
    } else if (trackIndex === 0) {
      setAnimate(false);
      setTrackIndex(testimonials.length);
    }
  };

  // Re-enable transition after instant clone-to-real snap
  useEffect(() => {
    if (animate) return undefined;
    const raf = window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => setAnimate(true));
    });
    return () => window.cancelAnimationFrame(raf);
  }, [animate]);

  const handlePointerDown = (e) => {
    pointerActive.current = true;
    dragStartX.current = e.clientX;
    setIsDragging(true);
    setAnimate(false);
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (!pointerActive.current) return;
    setDragOffset(e.clientX - dragStartX.current);
  };

  const finishDrag = () => {
    if (!pointerActive.current) return;
    pointerActive.current = false;
    setIsDragging(false);
    setAnimate(true);

    if (dragOffset < -45) {
      setTrackIndex((prev) => Math.min(extendedSlides.length - 1, prev + 1));
    } else if (dragOffset > 45) {
      setTrackIndex((prev) => Math.max(0, prev - 1));
    }
    setDragOffset(0);
  };

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className={`${sourceSans.className} relative bg-slate-50/50 border-b border-slate-200 py-14 sm:py-18 lg:py-22 overflow-hidden`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
        {/* Preserved Editorial Header */}
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-mono font-bold tracking-wider uppercase text-bronze-600">
                <span className="w-1.5 h-1.5 rounded-full bg-bronze-600" />
                <span>CLIENT FEEDBACK</span>
              </div>

              <h2
                id="testimonials-heading"
                className={`${oswald.className} text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-brand-950 uppercase leading-[1.08]`}
              >
                TRUSTED IN{" "}
                <span className="text-bronze-700">CONTINUOUS SERVICE.</span>
              </h2>
            </div>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-md font-normal">
              Feedback from maintenance leads and plant engineers running
              SealForge seals, pumps, and bearings across India.
            </p>
          </div>
        </Reveal>

        {/* Mobile & Tablet: Auto-Stepping (3.8s) + Draggable Infinite Carousel */}
        <div className="lg:hidden space-y-5">
          <div
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={finishDrag}
            onPointerCancel={finishDrag}
            className="overflow-hidden touch-pan-y cursor-grab active:cursor-grabbing"
          >
            <div
              onTransitionEnd={handleTransitionEnd}
              style={{
                transform: `translate3d(calc(${-trackIndex * 100}% + ${dragOffset}px), 0, 0)`,
              }}
              className={`flex items-stretch ${
                animate
                  ? "transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:duration-0"
                  : "transition-none"
              }`}
            >
              {extendedSlides.map((item, idx) => (
                <div
                  key={`${item.sector}-${idx}`}
                  aria-hidden={idx !== trackIndex}
                  className="w-full shrink-0 px-0.5"
                >
                  <div className="mx-auto max-w-xl h-full">
                    <TestimonialCard item={item} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Minimal Slide Indicators */}
          <div
            role="tablist"
            aria-label="Testimonial slides"
            className="flex items-center justify-center gap-2"
          >
            {testimonials.map((item, idx) => {
              const active = idx === realIndex;
              return (
                <button
                  key={item.sector}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`Show ${item.sector} feedback`}
                  onClick={() => {
                    setAnimate(true);
                    setTrackIndex(idx + 1);
                  }}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    active
                      ? "w-7 bg-[#253664]"
                      : "w-2 bg-steel-300 hover:bg-[#253664]/50"
                  }`}
                />
              );
            })}
          </div>
        </div>

        {/* Desktop: Three Equal-Height Open-Corner Cards */}
        <div className="hidden lg:grid lg:grid-cols-3 gap-6 items-stretch">
          {testimonials.map((item, idx) => (
            <Reveal key={item.sector} delay={idx * 75} className="h-full">
              <TestimonialCard item={item} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
