import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Analytics from "@/components/seo/Analytics";
import { SITE_INFO } from "@/data/app";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
  preload: false, // not rendered in visible UI — prevents unused preload warnings
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_INFO.url),
  title: {
    default: "Royal X Casino APK Download – Latest Version V2.54.1 for Android",
    template: "%s | Royal X Casino",
  },
  description: SITE_INFO.description,
  keywords: [
    "Royal X Casino APK",
    "Royal X Casino download",
    "Royal X Casino latest version",
    "online casino Pakistan",
    "real money earning app Pakistan",
    "casino app Easypaisa",
    "casino app JazzCash",
  ],
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png" },
    ],
    apple: "/apple-icon.png",
  },
  alternates: {
    canonical: SITE_INFO.url,
    languages: {
      "en-PK": SITE_INFO.url,
      "x-default": SITE_INFO.url,
    },
  },
  authors: [{ name: "Royal X Casino" }],
  creator: "Royal X Casino",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: SITE_INFO.locale,
    url: SITE_INFO.url,
    siteName: SITE_INFO.name,
    title: "Royal X Casino APK Download – Latest Version V2.54.1",
    description: SITE_INFO.description,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Royal X Casino APK" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Royal X Casino APK Download – Latest Version V2.54.1",
    description: SITE_INFO.description,
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-PK" suppressHydrationWarning data-scroll-behavior="smooth">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gray-950 text-gray-100 min-h-screen flex flex-col`}>
        <Analytics />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
