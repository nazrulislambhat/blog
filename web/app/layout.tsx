import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { site } from "@/lib/site";

// Brand type: IBM Plex Sans for body, IBM Plex Mono for headings, code and UI labels (brand/BRAND.md).
const plexSans = localFont({
  variable: "--font-plex-sans",
  display: "swap",
  src: [
    { path: "./fonts/IBMPlexSans-Regular.woff2", weight: "400" },
    { path: "./fonts/IBMPlexSans-Medium.woff2", weight: "500" },
    { path: "./fonts/IBMPlexSans-SemiBold.woff2", weight: "600" },
    { path: "./fonts/IBMPlexSans-Bold.woff2", weight: "700" },
  ],
});
const plexMono = localFont({
  variable: "--font-plex-mono",
  display: "swap",
  src: [
    { path: "./fonts/IBMPlexMono-Regular.woff2", weight: "400" },
    { path: "./fonts/IBMPlexMono-Medium.woff2", weight: "500" },
    { path: "./fonts/IBMPlexMono-SemiBold.woff2", weight: "600" },
    { path: "./fonts/IBMPlexMono-Bold.woff2", weight: "700" },
  ],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}: ${site.tagline}`, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  alternates: { canonical: "/", types: { "application/rss+xml": "/rss.xml" } },
  openGraph: {
    type: "website",
    siteName: site.name,
    url: site.url,
    images: [{ url: site.ogImage, width: 1200, height: 630, alt: "FossNoobs: tested Linux how-tos" }],
  },
  twitter: { card: "summary_large_image", images: [site.ogImage] },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  manifest: "/site.webmanifest",
  // AdSense site verification (the same id as public/ads.txt)
  other: { "google-adsense-account": site.adsense.client },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: site.themeColor.dark },
    { media: "(prefers-color-scheme: light)", color: site.themeColor.light },
  ],
};

// Runs before paint so there is no light/dark flash. Default: dark.
const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(t!=='light')document.documentElement.classList.add('dark')}catch(e){document.documentElement.classList.add('dark')}})()`;

// Who runs the site, for search engines: the fossnoobs brand, its social profiles and its parent company.
const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  alternateName: [site.nameInline, "fossnoobs"],
  url: site.url,
  logo: `${site.url}/icon-512.png`,
  email: site.email,
  sameAs: Object.values(site.social).filter(Boolean),
  parentOrganization: { "@type": "Organization", name: site.company.name, url: site.company.url },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${plexSans.variable} ${plexMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {/* Google AdSense: loads Auto ads (if enabled in AdSense) and powers the AdSlot units */}
        <script
          async
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${site.adsense.client}`}
          crossOrigin="anonymous"
        />
      </head>
      <body id="top">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
        {children}
      </body>
    </html>
  );
}
