import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans, Geist_Mono } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";
import { JsonLd } from "@/components/seo/JsonLd";
import { resortJsonLd } from "@/lib/seo/resort-schema";
import SiteAnalytics from "@/components/SiteAnalytics";
import ErpPageEdits from "@/components/cms/ErpPageEdits";
import ErpAntiFlicker from "@/components/cms/ErpAntiFlicker";
import { BRAND, getSiteOrigin } from "@/lib/seo/site-config";

/** Clean UI type for body, forms, and nav */
const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

/** Editorial headings — luxury villas tone */
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteOrigin()),
  title: {
    default: `${BRAND.name} | Private Villa Estate in Bhurban, Murree`,
    template: "%s",
  },
  // Resolved per route at build time, so every page carries a self-referencing canonical.
  alternates: { canonical: "./" },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
  description:
    "Himalaya Villas and Resort is a private villa estate in Bhurban, Murree Hills: 22 rooms across 3 villas, 3 apartments and a separate apartment for family stays, weddings and company offsites, where multiple groups and families can stay at the same time.",
  openGraph: {
    title: `${BRAND.name} | Private Villa Estate in Bhurban`,
    description:
      "A private villa estate in Bhurban, Murree Hills, for stays, weddings and gatherings.",
    url: "./",
    siteName: BRAND.name,
    type: "website",
    images: [{ url: "/assets/gallery-exterior.jpg", alt: `${BRAND.name}, Bhurban` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${BRAND.name} | Private Villa Estate in Bhurban`,
    description: "A private villa estate in Bhurban, Murree Hills, for stays, weddings and gatherings.",
    images: ["/assets/gallery-exterior.jpg"],
  },
  verification: {
    google: "_QECsDvX53vPNLld00dRcy0Ay9dA2bvaAZxmiz-DAkw",
    other: {
      "facebook-domain-verification": "s11kyssc5rh9kjer6xcnyw2yth7eok",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn("font-sans antialiased", dmSans.variable, cormorant.variable)} suppressHydrationWarning>
      <head>
        {/* Hides <main> on ERP-edited pages before the first paint; nothing on other pages. */}
        <ErpAntiFlicker />
        <BreadcrumbJsonLd />
        {/* Section 9.4: the one Resort block, on every page. */}
        <JsonLd items={[resortJsonLd]} />
      </head>
      <body className={`${geistMono.variable} min-h-dvh`} suppressHydrationWarning>
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-T4KVZ7PW"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        {/* End Google Tag Manager (noscript) */}
        {/* GTM, Google Ads and conversion tracking (skipped on /erp-preview). */}
        <SiteAnalytics />
        {/* Applies published ERP Page Editing changes; renders nothing. Must stay before {children}. */}
        <ErpPageEdits />
        {children}
      </body>
    </html>
  );
}
