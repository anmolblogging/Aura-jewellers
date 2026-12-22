import type { Metadata } from "next";
import { Cormorant_Garamond, Jost, Tiro_Devanagari_Hindi } from "next/font/google";
import "./globals.css";
import { EffectsLayer } from "@/components/EffectsLayer";
import { PageRail } from "@/components/PageRail";
import { RouteSignal } from "@/components/CircleLink";
import { ViewCursor } from "@/components/ViewCursor";

// Classical serif for headings, as in the diamonds mockup
const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const body = Jost({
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
  title: "Ambar House | Diamonds & Gemstones",
  description:
    "Ambar House Diamonds & Gemstones: rings, earrings and necklaces where the brilliance of diamonds meets the character of colour.",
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
