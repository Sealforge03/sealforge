"use client";

import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import Reveal from "@/components/about/Reveal";
import { companyInfo } from "@/data/company";

const channels = [
  {
    id: "phone",
    Icon: Phone,
    title: "Call Application Engineering",
    value: companyInfo.phoneDisplay,
    href: `tel:${companyInfo.phone.replace(/\s+/g, "")}`,
    description:
      "Available Monday – Friday, 9:00 AM – 5:00 PM IST for immediate technical assistance and urgent breakdown support.",
    action: "Call the technical desk",
  },
  {
    id: "email",
    Icon: Mail,
    title: "Email Technical Sales",
    value: companyInfo.email,
    href: `mailto:${companyInfo.email}`,
    description:
      "Send equipment datasheets, pump drawings, or tender specifications. We respond within 24 business hours.",
    action: "Send an email",
  },
  {
    id: "office",
    Icon: MapPin,
    title: "Registered Office & Facility",
    value: "Chunawala Compound, Kurla (West), Mumbai - 400 070",
    href: "#location",
    description:
      "Maharashtra, India. Direct logistical connectivity to domestic industrial zones and international shipping ports.",
    action: "View office location",
  },
];

export default function ContactChannels() {
  return (
    <section
      aria-labelledby="contact-channels-title"
      className="border-b border-slate-200 bg-slate-50/60 py-14 sm:py-18 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center space-y-2.5">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-bold tracking-widest uppercase text-bronze-600">
              <span className="w-1.5 h-1.5 rounded-full bg-bronze-600" />
              <span>Direct Engineering Desk</span>
            </div>
            <h2
              id="contact-channels-title"
              className="text-3xl font-bold tracking-tight text-brand-950 sm:text-4xl"
            >
              Reach our technical desk directly
            </h2>
          </div>
        </Reveal>

        <ul className="mt-8 grid gap-6 md:grid-cols-3 lg:mt-10 lg:gap-8">
          {channels.map(
            ({ id, Icon, title, value, href, description, action }, index) => (
              <li key={id} className="min-w-0">
                <Reveal delay={60 + index * 90} className="h-full">
                  <a
                    href={href}
                    aria-labelledby={`contact-${id}-action contact-${id}-value`}
                    aria-describedby={`contact-${id}-description`}
                    className="group relative flex h-full flex-col pt-11 sm:pt-12 focus:outline-none"
                  >
                    {/* Crisp White Brand Card Body */}
                    <div className="relative flex flex-1 flex-col items-center justify-between text-center rounded-[20px] border border-slate-200/85 bg-white px-5 pt-14 sm:pt-16 pb-6 shadow-[0_12px_30px_-12px_rgba(10,17,34,0.1)] group-hover:border-brand-700/35 group-hover:shadow-[0_20px_40px_-14px_rgba(10,17,34,0.16)] group-focus-visible:ring-2 group-focus-visible:ring-brand-700 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]">
                      {/* Large Overhanging Icon Emblem (~50% above top edge) */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-10 sm:-top-11 left-1/2 -translate-x-1/2 z-10 flex h-20 w-20 sm:h-[88px] sm:w-[88px] items-center justify-center rounded-[22px] border border-bronze-400/35 bg-[linear-gradient(145deg,#253664_0%,#101a35_55%,#0a1122_100%)] text-bronze-300 shadow-[0_14px_24px_rgba(10,17,34,0.24),inset_0_1px_0_rgba(255,255,255,0.2)] transform-gpu transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1.5 group-hover:scale-[1.03]"
                      >
                        <Icon
                          className="h-9 w-9 sm:h-10 sm:w-10"
                          strokeWidth={1.6}
                        />
                      </span>

                      {/* Stacked Content */}
                      <div className="relative z-10 flex w-full flex-col items-center gap-2 px-1">
                        {/* Brand Navy Pill */}
                        <span className="inline-flex items-center justify-center rounded-full bg-[#253664] px-4 py-1 text-[11px] font-mono font-semibold uppercase tracking-[0.1em] text-white shadow-xs">
                          {title}
                        </span>

                        {/* Contact Value */}
                        <p
                          id={`contact-${id}-value`}
                          className="mt-1 break-words text-lg font-bold leading-snug tracking-tight text-brand-950 sm:text-xl"
                        >
                          {value}
                        </p>

                        {/* Description */}
                        <p
                          id={`contact-${id}-description`}
                          className="text-xs sm:text-sm leading-relaxed text-slate-600"
                        >
                          {description}
                        </p>
                      </div>

                      {/* Bronze Action Label */}
                      <span
                        id={`contact-${id}-action`}
                        className="relative z-10 mt-4 text-xs font-bold uppercase tracking-[0.14em] text-bronze-700 group-hover:text-bronze-600 transition-colors"
                      >
                        {action}
                      </span>

                      {/* Bottom-Right Arrow */}
                      <span
                        aria-hidden="true"
                        className="absolute bottom-4 right-4 text-brand-950 group-hover:text-bronze-600 transform-gpu transition-[transform,color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      >
                        <ArrowUpRight className="w-5 h-5 stroke-[2.25]" />
                      </span>
                    </div>
                  </a>
                </Reveal>
              </li>
            ),
          )}
        </ul>
      </div>
    </section>
  );
}
