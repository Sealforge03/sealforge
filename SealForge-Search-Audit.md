# SealForge SEO, GEO, and AEO Audit

**Audit Date:** 2026-12-19  
**Git Branch & Commit:** `main` (`0e8f79a`)  
**Next.js Version:** `16.4.6` (App Router)  
**Scope:** Audit-only. No site code, product copy, DNS, deployment settings, or third-party accounts were modified by this audit.

---

## 1. Verdict

1. **What is already working and should be kept:**
   - **Technical SEO foundation in source & on `sealforge.vercel.app`:** `/sitemap.xml` returns 17 URLs (4 static pages + 13 product detail pages), `/robots.txt` allows crawling while disallowing `/api/`, invalid product slugs and unknown paths return `HTTP 404`, and `src/lib/seo.js` + `src/app/products/[slug]/page.js` generate `Organization`, `Product`, and `BreadcrumbList` JSON-LD without invented prices, stock, or ratings.
   - **Structured product data (`src/data/products.js`):** All 13 products have clear specifications, materials, features, and applications rendered in HTML.
   - **Enquiry & contact flow:** `src/data/company.js`, `src/components/contact/ContactLocation.jsx`, and `src/components/contact/ContactForm.jsx` provide consistent Mumbai address, phone (`+91 99878 15272`), email (`sales@sealforge.in`), and operating hours.

2. **What is missing or pending:**
   - **Primary custom domain (`https://sealforge.in`) not yet integrated:** Intentionally pending DNS/domain integration. Currently, `https://sealforge.vercel.app` serves `HTTP/1.1 200 OK`, while `SITE_URL` in `src/lib/seo.js` and `robots.txt` (`Host: https://sealforge.in`, `Sitemap: https://sealforge.in/sitemap.xml`) are configured for `https://sealforge.in`.
   - **Google Search Console & Google Business Profile:** No owner login/access was available in this session, so indexing status, selected canonical, search queries, and GBP consistency remain unverified.

3. **What exists locally but still needs deployment or live verification:**
   - Local working-tree updates (floating draggable WhatsApp button, Google Maps embed URL in `ContactLocation.jsx`, `ProductsHero.jsx` mobile text fix, `Footer.jsx` smooth scroll, and `?category=` query-param tab selection) exist in the local workspace and need to be committed, deployed, and verified on production.

4. **Top 2 actions SealForge should take first:**
   1. **P0 — Complete `sealforge.in` DNS/TLS integration on Vercel** so the canonical domain in `SITE_URL`, `robots.txt`, and `sitemap.xml` resolves and serves `200 OK` (with `www.sealforge.in` 301-redirecting to `https://sealforge.in/`).
   2. **P1 — Verify Google Search Console & submit `https://sealforge.in/sitemap.xml`** once DNS is live, then confirm all 17 URLs are indexed without canonical conflicts against `sealforge.vercel.app`.

---

## 2. Audit Table

| Area | Check | Source / Build Evidence | Live Evidence | Status | Next Action |
|---|---|---|---|---|---|
| **Deployment & Hosts** | Primary domain (`sealforge.in`) vs Vercel alias | `SITE_URL = "https://sealforge.in"` in `src/lib/seo.js` | `sealforge.vercel.app` returned `HTTP/1.1 200 OK`; `sealforge.in` not yet integrated | **Partial** | Complete DNS/TLS integration for `sealforge.in` on Vercel (P0) |
| **Sitemap** | `/sitemap.xml` URL count & validity | `src/app/sitemap.js` generates 4 static + 13 product URLs = 17 | `https://sealforge.vercel.app/sitemap.xml` returned `17` `<loc>` entries | **Done** | Resubmit `https://sealforge.in/sitemap.xml` in GSC once domain is live (P1) |
| **Crawling & Indexing** | `robots.txt` & preview `noindex` | `src/app/robots.js` disallows `/api/`; `src/app/layout.js` sets `noindex` only when `VERCEL_ENV === "preview"` | `https://sealforge.vercel.app/robots.txt` returns `Allow: /`, `Disallow: /api/`, `Sitemap: https://sealforge.in/sitemap.xml` | **Done** | Verify GSC indexing & ensure `sealforge.vercel.app` does not compete with `sealforge.in` (P1) |
| **404 Handling** | Invalid product slug & invalid path | `src/app/not-found.jsx` & `notFound()` in `src/app/products/[slug]/page.js` | `/products/invalid-slug-test` and `/nonexistent-page-test` on `sealforge.vercel.app` both returned `HTTP/1.1 404 Not Found` | **Done** | None |
| **Metadata & Schema** | Titles, descriptions, canonicals, OG, JSON-LD | `src/lib/seo.js`, `src/app/layout.js`, `src/app/products/[slug]/page.js` | Prerendered HTML served (`X-Nextjs-Prerender: 1`) | **Done** | Spot-check Rich Results Test on `sealforge.in` after DNS fix (P2) |
| **GSC & GBP** | Search Console & Google Business Profile | N/A (external accounts) | No owner access in this session | **Unverified** | Owner to verify GSC property & GBP listing details |

---

## 3. Page Inventory

Expected canonical routes from `src/app/sitemap.js` and `src/data/products.js` (17 total):

| URL Path | Purpose | Live Status (`sealforge.vercel.app`) | Canonical Match | In Sitemap | Main Issue |
|---|---|---|---|---|---|
| `/` | Home — brand overview, hero, portfolio, FAQ | `200 OK` | `https://sealforge.in/` | Yes | Primary domain unreachable |
| `/products` | Full product catalogue & category filter | `200 OK` | `https://sealforge.in/products` | Yes | Primary domain unreachable |
| `/about` | Company story, standards, founders | `200 OK` | `https://sealforge.in/about` | Yes | Primary domain unreachable |
| `/contact` | Technical enquiry form, Mumbai location, hours | `200 OK` | `https://sealforge.in/contact` | Yes | Primary domain unreachable |
| `/products/[slug]` (13 slugs) | Individual product specs, materials, applications | `200 OK` (404 on invalid) | `https://sealforge.in/products/[slug]` | Yes (all 13) | Primary domain unreachable |

---

## 4. Buyer-Question Results (AEO / GEO)

1. **What shaft sizes and operating limits does the SF-B balanced mechanical seal support?**
   - **Best URL:** `/products/balanced-mechanical-seal` (`src/data/products.js` lines 23–43)
   - **Answer found:** Shaft diameter `14 mm – 100 mm`, max pressure `Up to 25 bar`, temperature `-20 °C to +200 °C`, speed `Up to 20 m/s`, standard `EN 12756 (DIN 24960)`.
   - **Ambiguity / Note:** Operating limits are catalogue maximums; combined pressure/temperature/speed limits depend on fluid and face/elastomer selection (e.g., Carbon vs. SSiC, FKM vs. FFKM).

2. **Which SealForge pump models are listed for corrosive fluids, and what material options does each list?**
   - **Best URLs:**
     - `/products/solid-polymer-moulded-overhung-pumps` — Solid polymer construction (`PP`, `PVDF`, `UHMWPE`) for corrosive and chemically aggressive services.
     - `/products/armoured-solid-polymer-moulded-overhung-pumps` — Armoured solid polymer for corrosive chemical transfer.
     - `/products/polymer-lined-overhung-end-suction-pumps` — Ductile iron armour with `PP`, `PVDF`, `FEP`, and `PFA` linings up to `230 °C` and `16 bar`.

3. **Which water-lubricated cutlass bearing profiles and shell options are available?**
   - **Best URL:** `/products/water-lubricated-cutlass-bearings` (`src/data/products.js` lines 526–585)
   - **Answer found:**
     - **Profiles:** Fluted, Spiral, Circular, Polygon.
     - **Shell types & materials:** Cylindrical Sleeve & Integral Flanged Shell in Metallic (Brass, Bronze, Stainless Steel, Mild Steel) and Non-Metallic (Phenolic / Reinforced Thermoset Plastic, Composites).

4. **What information should a buyer send to request a technical quotation?**
   - **Best URL:** `/contact` (`src/components/contact/ContactForm.jsx`, `src/lib/enquirySchema.js`)
   - **Answer found:** Contact details (name, company, email, phone/WhatsApp), product category/series, and duty conditions (fluid/media, operating temperature, pressure, shaft size/speed, or equipment model).

5. **Where is SealForge located, and how can a buyer contact engineering?**
   - **Best URL:** `/contact` (`src/data/company.js`, `src/components/contact/ContactLocation.jsx`)
   - **Answer found:** Chunawala Compound, Kurla (West), Mumbai - 400 070, Maharashtra, India. Phone/WhatsApp: `+91 99878 15272`, Email: `sales@sealforge.in`, Hours: `Monday – Friday: 9:00 AM – 5:00 PM IST`.

---

## 5. Prioritized Implementation Plan

| Priority | Action | Affected Files / Routes | Expected Impact | Effort | Owner | Acceptance Test |
|---|---|---|---|---|---|---|
| **P0** | Point `sealforge.in` DNS/TLS to Vercel; 301-redirect `www` to apex `sealforge.in` | DNS / Vercel Dashboard | Makes canonical domain live & crawlable | S | Owner / DevOps | `curl -sI https://sealforge.in` returns `200 OK`; `https://www.sealforge.in` returns `301` → `https://sealforge.in/` |
| **P1** | Verify `https://sealforge.in` in Google Search Console & submit `sitemap.xml` | GSC | Accelerates indexing of all 17 canonical URLs | S | Owner | GSC shows `17` submitted URLs & 0 sitemap errors |
| **P2** | Run Google Rich Results Test on `/products/balanced-mechanical-seal` after DNS is live | `src/app/products/[slug]/page.js` | Confirms valid `Product` + `BreadcrumbList` JSON-LD | S | Developer | Rich Results Test reports 0 critical errors |

---

## 6. Owner Checklist

- [ ] Confirm DNS records for `sealforge.in` (and `www.sealforge.in` redirect) are pointed to Vercel and SSL is active.
- [ ] Grant/verify Google Search Console access for `https://sealforge.in` and submit `/sitemap.xml`.
- [ ] Confirm Google Business Profile listing name, Mumbai address (`Chunawala Compound, Kurla (West), Mumbai - 400 070`), phone (`+91 99878 15272`), and website URL (`https://sealforge.in`).

---

## 7. Measurement Baseline

| Metric | Current Baseline | Source |
|---|---|---|
| Indexed product pages | Unknown (GSC access unavailable; 13 product URLs in `sitemap.xml`) | Google Search Console |
| Non-branded impressions & clicks | Unknown | Google Search Console |
| Product landing-page visits | Unknown | Analytics (not yet configured) |
| Successful organic enquiries | Unknown | Analytics / `/api/enquiries` |
