import React from "react";
import ContactPageContent from "@/components/contact/ContactPageContent";
import {
  DEFAULT_SOCIAL_IMAGE,
  ORGANIZATION_ID,
  SITE_NAME,
  SITE_URL,
  buildOrganizationSchema,
  serializeJsonLd,
} from "@/lib/seo";

export const metadata = {
  title: "Contact SealForge | Mumbai Engineering & RFQ Support",
  description:
    "Contact SealForge engineers for mechanical seal selection, industrial pump sizing, and cutlass bearing quotes. Registered facility in Kurla, Mumbai.",
  keywords: [
    "contact SealForge",
    "contact mechanical seal manufacturer",
    "pump seal quotation Mumbai",
    "industrial pump supplier contact",
    "seal selection datasheet",
    "cutlass bearing enquiry",
    "Grundfos seal replacement cross reference",
    "Chunawala Compound Kurla West"
  ],
  alternates: {
    canonical: `${SITE_URL}/contact`,
  },
  openGraph: {
    title: "Contact SealForge | Mumbai Engineering & RFQ Support",
    description:
      "Contact SealForge engineers for mechanical seal selection, industrial pump sizing, and cutlass bearing quotes. Registered facility in Kurla, Mumbai.",
    url: `${SITE_URL}/contact`,
    siteName: SITE_NAME,
    type: "website",
    images: [
      {
        url: DEFAULT_SOCIAL_IMAGE,
        width: 1200,
        height: 630,
        alt: "Contact SealForge Engineering — Kurla, Mumbai",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact SealForge | Mumbai Engineering & RFQ Support",
    description:
      "Contact SealForge engineers for mechanical seal selection, industrial pump sizing, and cutlass bearing quotes. Registered facility in Kurla, Mumbai.",
    images: [DEFAULT_SOCIAL_IMAGE],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ContactPage",
      url: `${SITE_URL}/contact`,
      name: "Contact SealForge",
      description:
        "Technical inquiries, quotations, and office location in Kurla (West), Mumbai.",
      about: { "@id": ORGANIZATION_ID },
    },
    buildOrganizationSchema({ includeContactPoint: true }),
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: `${SITE_URL}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Contact",
          item: `${SITE_URL}/contact`,
        },
      ],
    },
  ],
};

export default function Contact() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <ContactPageContent />
    </>
  );
}
