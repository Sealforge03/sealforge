import { Clock, Mail, MapPin, Phone } from "lucide-react";
import Button from "@/components/common/Button";
import Reveal from "@/components/about/Reveal";
import { companyInfo } from "@/data/company";

const facilityAddress =
  "Chunawala Compound, Kurla (West), Mumbai - 400 070, Maharashtra, India";

const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  facilityAddress,
)}`;

const defaultMapEmbedUrl =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2872.254855452103!2d72.87409387373647!3d19.074502552022725!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c88d69e19b87%3A0x7d4aa265b0b63835!2sChunawala%20Compound%2C%2044%2C%20Lal%20Bahadur%20Shastri%20Marg%2C%20Shanti%20Nagar%2C%20Ambedkar%20Nagar%2C%20Kurla%20West%2C%20Kurla%2C%20Mumbai%2C%20Maharashtra%20400070!5e1!3m2!1sen!2sin!4v1797655647002!5m2!1sen!2sin";

const mapEmbedUrl =
  process.env.NEXT_PUBLIC_SEALFORGE_MAP_EMBED_URL || defaultMapEmbedUrl;

const contactLinkClass =
  "inline-flex min-h-10 w-fit max-w-full items-center gap-2.5 rounded-sm text-sm font-medium text-white/85 underline-offset-4 hover:text-white hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bronze-300";

export default function ContactLocation() {
  const phoneHref = `tel:${companyInfo.phone.replace(/\s+/g, "")}`;

  return (
    <section
      id="location"
      aria-labelledby="contact-location-title"
      className="scroll-mt-24 border-b border-slate-200 bg-white py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 overflow-hidden rounded-2xl sm:rounded-3xl border border-slate-200/90 bg-brand-950 shadow-[0_24px_60px_-24px_rgba(10,17,34,0.18)]">
            {/* Left Column: Facility Details (Never overlaps the map) */}
            <div className="lg:col-span-5 xl:col-span-4 flex flex-col justify-between bg-brand-950 p-6 sm:p-8 text-white">
              <div>
                <div className="mb-3 inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-bronze-300">
                  <MapPin aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-bronze-400" />
                  <span>Kurla West, Mumbai</span>
                </div>

                <h2
                  id="contact-location-title"
                  className="text-2xl sm:text-3xl font-bold leading-tight tracking-tight"
                >
                  Visit our{" "}
                  <span className="text-bronze-400">Mumbai facility</span>
                </h2>

                <address className="mt-4 text-sm not-italic leading-6 text-white/85">
                  <span className="block font-semibold text-white">SealForge</span>
                  Chunawala Compound
                  <br />
                  Kurla (West), Mumbai - 400 070
                  <br />
                  Maharashtra, India
                </address>

                <div className="mt-5">
                  <Button
                    variant="white"
                    href={directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Get directions
                  </Button>
                </div>
              </div>

              <div className="mt-6 border-t border-white/15 pt-5 space-y-3">
                <div className="flex items-start gap-2.5">
                  <Clock
                    aria-hidden="true"
                    className="mt-0.5 h-4 w-4 shrink-0 text-bronze-300"
                  />
                  <p className="text-xs sm:text-sm leading-5 text-white/85">
                    <span className="block font-semibold text-white">
                      Engineering desk hours
                    </span>
                    Monday–Friday · 9:00 AM–5:00 PM IST
                    <span className="block text-white/65">Saturday – Sunday · Closed</span>
                  </p>
                </div>

                <div className="flex flex-col gap-1 pt-1">
                  <a href={phoneHref} className={contactLinkClass}>
                    <Phone
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-bronze-300"
                    />
                    {companyInfo.phoneDisplay}
                  </a>

                  <a
                    href={`mailto:${companyInfo.email}`}
                    className={contactLinkClass}
                  >
                    <Mail
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-bronze-300"
                    />
                    <span className="min-w-0 break-all">{companyInfo.email}</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Full Unobstructed Interactive Map */}
            <div className="lg:col-span-7 xl:col-span-8 relative min-h-[18rem] sm:min-h-[22rem] lg:min-h-[28rem] bg-slate-100">
              <iframe
                title="Map of the SealForge facility in Kurla West, Mumbai"
                src={mapEmbedUrl}
                loading="lazy"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
                className="absolute inset-0 h-full w-full border-0"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
