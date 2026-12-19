import { companyInfo } from "@/data/company";

export const SITE_URL = "https://www.sealforge.in";
export const SITE_NAME = "SealForge";
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const DEFAULT_SOCIAL_IMAGE = `${SITE_URL}/og-image.jpg`;

/**
 * Resolve a public path or imported Next.js static image object to an absolute URL.
 */
export function resolveAbsoluteUrl(asset, fallback = DEFAULT_SOCIAL_IMAGE) {
  const raw =
    typeof asset === "string"
      ? asset
      : asset && typeof asset.src === "string"
        ? asset.src
        : "";

  if (!raw) return fallback;
  if (/^https?:\/\//i.test(raw)) return raw;
  return `${SITE_URL}${raw.startsWith("/") ? raw : `/${raw}`}`;
}

/**
 * Safely serialize JSON-LD for inline <script type="application/ld+json">.
 */
export function serializeJsonLd(data) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

/**
 * Shared Organization JSON-LD node aligned with companyInfo.
 */
export function buildOrganizationSchema({ includeContactPoint = false } = {}) {
  const org = {
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: companyInfo.name,
    legalName: companyInfo.legalName,
    url: SITE_URL,
    logo: `${SITE_URL}/sealforge-blue.png`,
    slogan: "Precision. Performance. Trust.",
    email: companyInfo.email,
    telephone: companyInfo.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: companyInfo.address.line1,
      addressLocality: "Mumbai",
      addressRegion: companyInfo.address.state,
      postalCode: "400070",
      addressCountry: "IN",
    },
  };

  if (includeContactPoint) {
    org.contactPoint = {
      "@type": "ContactPoint",
      telephone: companyInfo.phone,
      email: companyInfo.email,
      contactType: "technical support and sales",
      areaServed: "IN",
      availableLanguage: ["English", "Hindi"],
    };
  }

  return org;
}

/**
 * Build a clean, non-repetitive page title and meta description for a product record.
 */
export function buildProductSeo(product) {
  const sub = product.subLabel?.trim();
  const hasDistinctSub =
    sub && !product.name.toLowerCase().includes(sub.toLowerCase());
  const title = hasDistinctSub
    ? `${product.name} (${sub}) | ${SITE_NAME}`
    : `${product.name} | ${SITE_NAME}`;

  const specs = product.specs || {};
  const differentiator =
    specs.shaftDiameter && specs.maxPressure
      ? `Shaft sizes ${specs.shaftDiameter}, pressure ${specs.maxPressure.toLowerCase()}`
      : specs.capacity && specs.head
        ? `Capacity ${specs.capacity.toLowerCase()}, head ${specs.head.toLowerCase()}`
        : specs.shaftDiameter
          ? `Shaft sizes ${specs.shaftDiameter}`
          : specs.standard
            ? `Built to ${specs.standard}`
            : "";

  const tagline = (product.tagline || "").replace(/\.+$/, "");
  const description = differentiator
    ? `${tagline}. ${differentiator}. Request a technical quotation from SealForge Mumbai.`
    : `${tagline}. Engineered and manufactured by SealForge in Mumbai, India.`;

  return { title, description };
}

