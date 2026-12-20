import type { Metadata } from "next";
import { Space_Grotesk, Inter, IBM_Plex_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SiteHeader } from "@/components/site/header";
import { SiteFooter } from "@/components/site/footer";
import { Cursor } from "@/components/site/cursor";
import { ScrollProgress } from "@/components/site/scroll-progress";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://formfuture.studio"),
  title: {
    default: "FORM / FUTURE — Art is not limited to a canvas",
    template: "%s — FORM / FUTURE",
  },
  description:
    "FORM / FUTURE is an independent multidisciplinary art and design house working across wearable art, collectible objects and contemporary living. Wearable expressions. Collectible objects. New ways of living.",
  keywords: [
    "wearable art",
    "experimental fashion",
    "collectible design",
    "contemporary art",
    "sculpture",
    "artistic furniture",
    "design house",
    "FORM FUTURE",
  ],
  authors: [{ name: "FORM / FUTURE" }],
  openGraph: {
    title: "FORM / FUTURE — Art is not limited to a canvas",
    description:
      "An independent multidisciplinary art and design house. Wearable expressions. Collectible objects. New ways of living.",
    type: "website",
    siteName: "FORM / FUTURE",
  },
  twitter: {
    card: "summary_large_image",
    title: "FORM / FUTURE",
    description:
      "An independent multidisciplinary art and design house exploring wearable art, collectible objects and contemporary living.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "FORM / FUTURE",
    url: "https://formfuture.studio",
    description:
      "Independent multidisciplinary art and design house working across wearable art, collectible objects and contemporary living.",
    foundingDate: "2024",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bengaluru",
      addressCountry: "IN",
    },
    email: "studio@formfuture.studio",
    sameAs: ["https://formfuture.studio"],
  };

  return (
    <html lang="en">
      <body
        className={`${spaceGrotesk.variable} ${inter.variable} ${plexMono.variable} antialiased`}
      >
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:bg-lime focus:px-5 focus:py-3 focus:text-ink mono"
        >
          Skip to content
        </a>
        <TooltipProvider>
          <Cursor />
          <ScrollProgress />
          <SiteHeader />
          <main id="main">{children}</main>
          <SiteFooter />
          <Toaster theme="dark" position="bottom-right" />
        </TooltipProvider>
        {/* WARNING FOR AGENT: DO NOT REMOVE THIS SCRIPT */}
        <Script src="https://cdn.jsdelivr.net/gh/IdeavoAI/ideavo-scripts@latest/scripts/ideavo.min.js" />
      </body>
    </html>
  );
}
