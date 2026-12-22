import type { Metadata, Viewport } from "next";
import { Arimo, Geist, Geist_Mono, Poppins } from "next/font/google";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ScrollProgress } from "@/components/shared/scroll-effects";
import { ToneSync } from "@/components/shared/tone-sync";
import { siteConfig } from "@/config/site";
import { getSiteUrl } from "@/lib/site-url";

import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const wordmark = Poppins({
  variable: "--font-wordmark",
  weight: ["600", "700"],
  subsets: ["latin"],
});
const display = Arimo({
  variable: "--font-display",
  weight: ["400", "700"],
  subsets: ["latin"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: `${siteConfig.name} · ${siteConfig.motto}`,
    template: `%s · ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    title: `${siteConfig.name} · ${siteConfig.motto}`,
    description: siteConfig.description,
    locale: "en_GB",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} · ${siteConfig.motto}`,
    description: siteConfig.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${display.variable} ${wordmark.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-sans">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-rwth"
        >
          Skip to content
        </a>
        <ScrollProgress />
        <SiteHeader />
        {/* The minimum height keeps the footer on the dark part of the gradient. */}
        <main id="main" className="min-h-[60rem] flex-1 md:min-h-0">
          {children}
        </main>
        <SiteFooter />
        <ToneSync />
      </body>
    </html>
  );
}
