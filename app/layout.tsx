import type React from "react";
import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Analytics } from "@vercel/analytics/next";
import { Suspense } from "react";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://nwc-playground.vercel.app"),
  title: {
    default: "NWC Playground - Nostr Wallet Connect Testing Interface",
    template: "%s | NWC Playground",
  },
  description:
    "Test and explore Nostr Wallet Connect (NWC) commands in a developer-friendly playground. Connect your Lightning wallet, execute NWC methods, and send Lightning payments with Bitcoin Connect integration.",
  keywords: [
    "Nostr Wallet Connect",
    "NWC",
    "Lightning Network",
    "Bitcoin",
    "Lightning Wallet",
    "Bitcoin Connect",
    "Alby",
    "WebLN",
    "Lightning Payments",
    "Nostr",
    "NIP-47",
    "Lightning Invoice",
    "Keysend",
    "Bitcoin Playground",
  ],
  authors: [
    {
      name: "Krrish Sehgal",
      url: "https://github.com/krrish-sehgal",
    },
  ],
  creator: "Krrish Sehgal",
  publisher: "Krrish Sehgal",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://nwc-playground.vercel.app",
    title: "NWC Playground - Nostr Wallet Connect Testing Interface",
    description:
      "Test and explore Nostr Wallet Connect (NWC) commands in a developer-friendly playground. Connect your Lightning wallet and execute NWC methods.",
    siteName: "NWC Playground",
  },
  twitter: {
    card: "summary_large_image",
    title: "NWC Playground - Nostr Wallet Connect Testing Interface",
    description:
      "Test and explore Nostr Wallet Connect (NWC) commands. Connect your Lightning wallet and execute NWC methods.",
    creator: "@krrish_sehgal",
  },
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
  category: "technology",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable} antialiased`}
      suppressHydrationWarning
    >
      <body className="font-sans">
        <Suspense fallback={null}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  );
}
