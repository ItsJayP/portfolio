import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { site } from "@/lib/site";
import { bootScript } from "@/lib/boot-script";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { Cursor } from "@/components/motion/Cursor";
import { Preloader } from "@/components/layout/Preloader";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { JsonLd } from "@/components/seo/JsonLd";

// Type system: Geist (display + UI), Geist Mono (labels/metadata), Instrument Serif italic (accents).
// All self-hosted: no request to Google Fonts at dev or build time, so a flaky network can't
// silently swap in fallback fonts. Geist comes from Vercel's `geist` package
// (exposes --font-geist-sans / --font-geist-mono); Instrument Serif (OFL) lives in ./fonts.
const geistSans = GeistSans;
const geistMono = GeistMono;
const instrumentSerif = localFont({
  variable: "--font-instrument-serif",
  display: "swap",
  src: [
    { path: "./fonts/InstrumentSerif-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/InstrumentSerif-Italic.woff2", weight: "400", style: "italic" },
  ],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.shortName} — ${site.role}`,
    template: `%s — ${site.shortName}`,
  },
  description: site.description,
  applicationName: `${site.shortName} Portfolio`,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  keywords: [
    "Jay Patel",
    "Jaykumar Patel",
    "software engineer",
    "full-stack developer",
    "React",
    "Next.js",
    "Django REST Framework",
    "University of Saskatchewan",
    "Saskatoon",
    "new grad",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_CA",
    url: site.url,
    siteName: `${site.shortName} — Portfolio`,
    title: `${site.shortName} — ${site.role}`,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.shortName} — ${site.role}`,
    description: site.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0a0c0f",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-CA"
      suppressHydrationWarning // the boot script adds classes/attributes before React hydrates
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <noscript>
          <style>{`.preloader{display:none!important}`}</style>
        </noscript>
        <JsonLd />
      </head>
      <body className="grain min-h-dvh bg-ink text-frost">
        <SmoothScroll>
          <Preloader />
          <Header />
          {children}
          <Footer />
          <Cursor />
        </SmoothScroll>
      </body>
    </html>
  );
}
