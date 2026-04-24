import type { Metadata, Viewport } from "next";
import { DM_Sans, DM_Serif_Display } from "next/font/google";
import "./globals.css";
import { Footer } from "@/components/layout/Footer";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { SITE_URL } from "@/lib/seo";

const display = DM_Serif_Display({ subsets: ["latin"], weight: "400", variable: "--font-display" });
const bodyFont = DM_Sans({ subsets: ["latin"], variable: "--font-body" });

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#fdf5ea",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "GeauxFind — Discover the Best of Acadiana | Food, Events & Hidden Gems",
    template: "%s | GeauxFind",
  },
  description:
    "AI-curated local discovery for Acadiana, Louisiana — find top food, festivals, live music, crawfish spots, and hidden local gems.",
  alternates: { canonical: SITE_URL },
  other: {
    "geo.region": "US-LA",
    "geo.placename": "Lafayette, Louisiana",
    "geo.position": "30.2241;-92.0198",
    ICBM: "30.2241, -92.0198",
  },
  manifest: "/manifest.json",
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: "GeauxFind — Discover Acadiana",
    description: "Find the best food, events, music, and hidden gems across Lafayette and Acadiana.",
    type: "website",
    locale: "en_US",
    siteName: "GeauxFind",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "GeauxFind — Discover Acadiana" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "GeauxFind — Discover Acadiana",
    description: "Find the best food, events, music, and hidden gems across Lafayette and Acadiana.",
    images: ["/og-image.png"],
  },
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}#website`,
  name: "GeauxFind",
  url: SITE_URL,
  description: "AI-curated local discovery for Acadiana, Louisiana.",
  inLanguage: "en-US",
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: `${SITE_URL}/search?q={search_term_string}`,
    },
    "query-input": "required name=search_term_string",
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}#organization`,
  name: "GeauxFind",
  url: SITE_URL,
  logo: `${SITE_URL}/og-image.png`,
  areaServed: {
    "@type": "AdministrativeArea",
    name: "Acadiana, Louisiana",
  },
  slogan: "Geaux Find It.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${bodyFont.variable} bg-[var(--cream)] pb-20 text-[var(--cast-iron)] md:pb-0`}>
        <JsonLd data={websiteSchema} />
        <JsonLd data={organizationSchema} />
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-white focus:px-3 focus:py-2 focus:text-sm focus:shadow">
          Skip to content
        </a>
        <SiteHeader />
        <Breadcrumbs />
        <div id="main">{children}</div>
        <Footer />
        <MobileBottomNav />
      </body>
    </html>
  );
}
