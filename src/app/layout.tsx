import type { Metadata } from "next";
import { Fraunces, Geist, Tiro_Devanagari_Hindi } from "next/font/google";
import "./globals.css";
import { EffectsLayer } from "@/components/EffectsLayer";
import { PageRail } from "@/components/PageRail";
import { RouteSignal } from "@/components/CircleLink";
import { ViewCursor } from "@/components/ViewCursor";

const display = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["SOFT", "WONK", "opsz"],
  variable: "--font-display",
  display: "swap",
});

const body = Geist({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

// For the odd word in Devanagari, as on old shop signs
const deva = Tiro_Devanagari_Hindi({
  subsets: ["devanagari"],
  weight: "400",
  variable: "--font-deva",
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Vault Release | Fraser & Hawes — Silversmiths Since 1869",
  description:
    "Silver made at yesterday's price. Yours today. We made these pieces years ago, before silver's price rise. Now we're passing that on, with up to 50% off.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${deva.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <noscript>
          <style>{".preloader{display:none!important}"}</style>
        </noscript>
        <RouteSignal />
        <EffectsLayer />
        <PageRail />
        <ViewCursor />
        {children}
      </body>
    </html>
  );
}
