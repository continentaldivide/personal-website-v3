import type { Metadata } from "next";
import { Inter, Spectral } from "next/font/google";
import { site } from "@/content/site";
import { SiteHeader } from "@/components/site-header";
import { Analytics } from "@/components/analytics";
import "./globals.css";

// Display serif — used for hero, titles, project/post names, body prose.
const spectral = Spectral({
  variable: "--font-spectral",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

// Sans — wordmark, nav, uppercase labels, tags, chips.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.role}`,
    template: `%s — ${site.name}`,
  },
  description: site.blurb,
  openGraph: {
    title: `${site.name} — ${site.role}`,
    description: site.blurb,
    type: "website",
    url: site.url,
  },
  alternates: {
    types: { "application/rss+xml": "/feed.xml" },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${spectral.variable} ${inter.variable} h-full`}>
      <body className="min-h-full w-screen overflow-x-hidden bg-bg text-ink">
        <SiteHeader />
        <main>{children}</main>
        <Analytics />
      </body>
    </html>
  );
}
