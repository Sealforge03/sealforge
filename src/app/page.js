import HeroSection from "@/components/home/HeroSection";
import ProductPortfolio from "@/components/home/ProductPortfolio";
import MaterialsSection from "@/components/home/MaterialsSection";
import ApplicationsSection from "@/components/home/ApplicationsSection";
import EngineeringStory from "@/components/home/EngineeringStory";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import FaqSection from "@/components/home/FaqSection";
import FinalCtaSection from "@/components/home/FinalCtaSection";
import { homeFaqs } from "@/data/homeFaq";
import {
  DEFAULT_SOCIAL_IMAGE,
  ORGANIZATION_ID,
  SITE_NAME,
  SITE_URL,
  buildOrganizationSchema,
  serializeJsonLd,
} from "@/lib/seo";

export const metadata = {
  title: "SealForge | Mechanical Seals, Industrial Pumps & Cutlass Bearings",
  description:
    "SealForge manufactures precision mechanical seals (SF Series), industrial centrifugal pumps, and water-lubricated cutlass bearings in Mumbai, India. Engineered for severe duty.",
  keywords: [
    "SealForge",
    "mechanical seal manufacturer India",
    "industrial pump manufacturer",
    "water lubricated cutlass bearing",
    "balanced mechanical seals",
    "polymer lined chemical pump",
    "Grundfos replacement seal",
    "stern tube cutlass bearing",
    "EN 12756 mechanical seal",
    "ISO 5199 centrifugal pump",
    "Chunawala Compound Kurla West"
  ],
  alternates: { canonical: `${SITE_URL}/` },
  openGraph: {
    title: "SealForge | Mechanical Seals, Industrial Pumps & Cutlass Bearings",
    description:
      "SealForge manufactures precision mechanical seals (SF Series), industrial centrifugal pumps, and water-lubricated cutlass bearings in Mumbai, India.",
    url: `${SITE_URL}/`,
    siteName: SITE_NAME,
    type: "website",
    images: [
      {
        url: DEFAULT_SOCIAL_IMAGE,
        width: 1200,
        height: 630,
        alt: "SealForge — Mechanical Seals, Industrial Pumps & Cutlass Bearings",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SealForge | Mechanical Seals, Industrial Pumps & Cutlass Bearings",
    description:
      "SealForge manufactures precision mechanical seals (SF Series), industrial centrifugal pumps, and water-lubricated cutlass bearings in Mumbai, India.",
    images: [DEFAULT_SOCIAL_IMAGE],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: SITE_NAME,
      description:
        "Indian manufacturer of mechanical seals, industrial pumps and water-lubricated cutlass bearings.",
      publisher: { "@id": ORGANIZATION_ID },
    },
    buildOrganizationSchema({ includeContactPoint: true }),
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      mainEntity: homeFaqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(jsonLd),
        }}
      />
      <main className="w-full flex flex-col">
        {/* Section 01: Hero — Brand Value Proposition & Trust Strip */}
        <HeroSection />

        {/* Section 02: Three Product Pillars (Mechanical Seals, Pumps, Bearings) */}
        <ProductPortfolio />

        {/* Section 03: Material Science & High-Duty Engineering Standards */}
        <MaterialsSection />

        {/* Section 04: Demanding Industries Served */}
        <ApplicationsSection />

        {/* Section 05: Application-First Selection Workflow (4 Steps) */}
        <EngineeringStory />

        {/* Section 06: Field Performance & Client Feedback */}
        <TestimonialsSection />

        {/* Section 07: Engineering FAQ */}
        <FaqSection />

        {/* Section 08: Final Conversion CTA & Direct Engineering Helpline */}
        <FinalCtaSection />
      </main>
    </>
  );
}
