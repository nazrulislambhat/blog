import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { site } from "@/lib/site";
import { withBase } from "@/lib/base";

// Brand type: Space Mono (the StackNothing wordmark face) for headings, labels and code; IBM Plex Sans for body text.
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
    { path: "./fonts/SpaceMono-Regular.woff2", weight: "400" },
    { path: "./fonts/SpaceMono-Bold.woff2", weight: "700" },
  ],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}: ${site.tagline}`, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  alternates: { canonical: site.url, types: { "application/rss+xml": "/rss.xml" } },
  openGraph: {
    type: "website",
    siteName: site.name,
    url: site.url,
    images: [{ url: site.ogImage, width: 1200, height: 630, alt: "StackNothing Blog: engineering notes from StackNothing" }],
  },
  twitter: { card: "summary_large_image", images: [site.ogImage] },
  icons: {
    icon: [
      { url: withBase("/favicon.ico"), sizes: "48x48" },
      { url: withBase("/favicon.svg"), type: "image/svg+xml" },
    ],
    apple: [{ url: withBase("/apple-touch-icon.png"), sizes: "180x180" }],
  },
  manifest: withBase("/site.webmanifest"),
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: site.themeColor.dark },
    { media: "(prefers-color-scheme: light)", color: site.themeColor.light },
  ],
};

// Runs before paint so there is no light/dark flash. Default: dark.
const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(t!=='light')document.documentElement.classList.add('dark')}catch(e){document.documentElement.classList.add('dark')}})()`;

// For search engines: the blog, and the company that publishes it.
const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Blog",
  name: site.name,
  url: site.url,
  description: site.description,
  publisher: {
    "@type": "Organization",
    name: site.company.name,
    alternateName: site.company.short,
    url: site.company.url,
    logo: `${site.url}/icon-512.png`,
    sameAs: Object.values(site.social).filter(Boolean),
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${plexSans.variable} ${plexMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body id="top">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
        {children}
      </body>
    </html>
  );
}
