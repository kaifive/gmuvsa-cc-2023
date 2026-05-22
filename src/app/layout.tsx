import type { Metadata } from "next";
import { Geist, Cinzel } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { siteConfig } from "@/lib/show-config";
import { SmokeBackground } from "@/components/SmokeBackground";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s — ${siteConfig.title}`,
  },
  description: siteConfig.description,
  keywords: [
    "Grown UP",
    "Ký Ức Vĩnh Cửu",
    "GMU VSA",
    "George Mason Vietnamese Student Association",
    "Culture Show 2023",
    "Vietnamese theater",
    "Vietnamese mythology",
    "W.T. Woodson High School",
  ],
  authors: [{ name: "GMU Vietnamese Student Association" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    siteName: siteConfig.title,
    title: siteConfig.title,
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${cinzel.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-void text-parchment selection:bg-mist/40 selection:text-bone">
        <SmokeBackground />
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
