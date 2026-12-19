import AboutPage from "@/components/about/AboutPage";
import {
  DEFAULT_SOCIAL_IMAGE,
  ORGANIZATION_ID,
  SITE_NAME,
  SITE_URL,
  buildOrganizationSchema,
  serializeJsonLd,
} from "@/lib/seo";

export const metadata = {
  title: "About SealForge | Indian Engineering for Rotating Equipment",
  description:
    "Learn about SealForge, a Mumbai-based manufacturer of mechanical seals, industrial centrifugal pumps, and water-lubricated cutlass bearings built for severe duty.",
  keywords: [
    "About SealForge",
    "mechanical seal manufacturer Mumbai",
    "industrial pump engineering India",
    "cutlass bearing manufacturer",
    "rotating equipment sealing solutions",
    "chemical process pump manufacturer",
    "water lubricated sleeve bearing supplier",
    "Chunawala Compound Kurla West"
  ],
  alternates: { canonical: `${SITE_URL}/about` },
  openGraph: {
    title: "About SealForge | Indian Engineering for Rotating Equipment",
    description:
      "Learn about SealForge, a Mumbai-based manufacturer of mechanical seals, industrial centrifugal pumps, and water-lubricated cutlass bearings built for severe duty.",
    url: `${SITE_URL}/about`,
    siteName: SITE_NAME,
    type: "website",
    images: [
      {
        url: DEFAULT_SOCIAL_IMAGE,
        width: 1200,
        height: 630,
        alt: "About SealForge — Mumbai Rotating Equipment Manufacturer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About SealForge | Indian Engineering for Rotating Equipment",
    description:
      "Learn about SealForge, a Mumbai-based manufacturer of mechanical seals, industrial centrifugal pumps, and water-lubricated cutlass bearings built for severe duty.",
    images: [DEFAULT_SOCIAL_IMAGE],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      url: `${SITE_URL}/about`,
      name: "About SealForge",
      description:
        "SealForge is a Mumbai-based manufacturer of mechanical seals, industrial pumps and water-lubricated cutlass bearings.",
      about: { "@id": ORGANIZATION_ID },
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
          name: "About",
          item: `${SITE_URL}/about`,
        },
      ],
    },
  ],
};

export default function AboutRoute() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(jsonLd),
        }}
      />
      <AboutPage />
    </>
  );
}
