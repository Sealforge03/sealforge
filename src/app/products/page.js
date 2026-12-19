import React from "react";
import ProductsPageContent from "@/components/products/ProductsPageContent";
import {
  DEFAULT_SOCIAL_IMAGE,
  ORGANIZATION_ID,
  SITE_NAME,
  SITE_URL,
  buildOrganizationSchema,
  serializeJsonLd,
} from "@/lib/seo";

export const metadata = {
  title: "Industrial Mechanical Seals, Pumps & Bearings | SealForge",
  description:
    "Explore SealForge industrial mechanical seals (SF Series), non-API overhung pumps (metallic & polymer-lined), and water-lubricated cutlass bearings (25–400mm). Direct application engineering and custom manufacturing in Mumbai.",
  keywords: [
    "mechanical seal manufacturer India",
    "industrial centrifugal pumps",
    "cutlass bearings India",
    "balanced mechanical seal SF-B",
    "PTFE bellows mechanical seal",
    "polymer lined pump PVDF",
    "water lubricated sleeve bearing",
    "Grundfos replacement pump seal",
    "chemical process pump ISO 5199",
    "ANSI B73.1 overhung pump",
    "EN 12756 mechanical seal",
    "Chunawala Compound Kurla West"
  ],
  alternates: {
    canonical: `${SITE_URL}/products`,
  },
  openGraph: {
    title: "Industrial Mechanical Seals, Pumps & Bearings | SealForge",
    description:
      "Explore SealForge industrial mechanical seals (SF Series), non-API overhung pumps (metallic & polymer-lined), and water-lubricated cutlass bearings (25–400mm). Built for demanding rotating equipment.",
    url: `${SITE_URL}/products`,
    siteName: SITE_NAME,
    type: "website",
    images: [
      {
        url: DEFAULT_SOCIAL_IMAGE,
        width: 1200,
        height: 630,
        alt: "SealForge Industrial Mechanical Seals, Pumps & Cutlass Bearings",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Industrial Mechanical Seals, Pumps & Bearings | SealForge",
    description:
      "Explore SealForge industrial mechanical seals (SF Series), non-API overhung pumps (metallic & polymer-lined), and water-lubricated cutlass bearings (25–400mm).",
    images: [DEFAULT_SOCIAL_IMAGE],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      url: `${SITE_URL}/products`,
      name: "SealForge Products — Mechanical Seals, Industrial Pumps & Cutlass Bearings",
      description:
        "Complete product catalog of SealForge mechanical seals, chemical process centrifugal pumps, and water-lubricated sleeve bearings.",
      about: { "@id": ORGANIZATION_ID },
      mainEntity: {
        "@type": "ItemList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Mechanical Seals (SF Series)",
            description: "Seven series covering balanced, unbalanced, PTFE bellows, and Grundfos replacement seals.",
            url: `${SITE_URL}/products#mechanical-seals`
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Industrial Centrifugal Pumps",
            description: "Non-API overhung pumps in metallic, solid polymer, and polymer-lined constructions up to 600 m³/hr.",
            url: `${SITE_URL}/products#industrial-pumps`
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Water-Lubricated Cutlass Bearings",
            description: "Sleeve bearings for marine propulsion and vertical pumps from 25 mm to 400 mm shaft diameters.",
            url: `${SITE_URL}/products#cutlass-bearings`
          }
        ]
      }
    },
    buildOrganizationSchema(),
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
          name: "Products",
          item: `${SITE_URL}/products`,
        },
      ],
    },
  ],
};

export default function ProductsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <ProductsPageContent />
    </>
  );
}
