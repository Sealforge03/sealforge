import { Plus_Jakarta_Sans, Geist_Mono } from "next/font/google";
import { getImageProps } from "next/image";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SmoothScrollProvider from "@/components/layout/SmoothScrollProvider";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import productsHeroCompositeImg from "@/assets/about/SealForge Industrial Pump Components.png";
import { DEFAULT_SOCIAL_IMAGE, SITE_NAME, SITE_URL } from "@/lib/seo";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const isPreviewDeployment =
  process.env.VERCEL_ENV === "preview" ||
  process.env.NEXT_PUBLIC_VERCEL_ENV === "preview";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: "SealForge | Precision Industrial Seals, Bearings & Process Pumps",
  description:
    "SealForge manufactures precision-engineered mechanical seals (balanced, unbalanced, cartridge, OEM replacement), water-lubricated cutlass bearings, and industrial process pumps. Precision. Performance. Trust.",
  keywords: [
    "industrial mechanical seals",
    "balanced mechanical seal",
    "cartridge seal",
    "cutlass bearings",
    "water lubricated sleeve bearing",
    "chemical process pumps",
    "overhung centrifugal pump",
    "polymer lined pump",
    "SealForge Mumbai",
    "EN 12756 seals",
    "ISO 5199 pumps"
  ],
  authors: [{ name: "SealForge Engineering" }],
  robots: isPreviewDeployment
    ? { index: false, follow: false }
    : { index: true, follow: true },
  openGraph: {
    siteName: SITE_NAME,
    locale: "en_IN",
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
    images: [DEFAULT_SOCIAL_IMAGE],
  },
};

export default function RootLayout({ children }) {
  const { props: productsHeroPreload } = getImageProps({
    src: productsHeroCompositeImg,
    alt: "",
    sizes: "(max-width: 640px) 98vw, (max-width: 1024px) 92vw, 86vw",
  });

  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link
          rel="preload"
          as="image"
          href={productsHeroPreload.src}
          imageSrcSet={productsHeroPreload.srcSet}
          imageSizes={productsHeroPreload.sizes}
          fetchPriority="low"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js');",
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col font-sans bg-white text-steel-900 selection:bg-brand-700 selection:text-white">
        <SmoothScrollProvider>
          <Navbar />
          <main className="flex-1 w-full">{children}</main>
          <Footer />
        </SmoothScrollProvider>
        <WhatsAppButton />
      </body>
    </html>
  );
}
