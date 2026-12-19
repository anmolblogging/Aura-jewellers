import type { Metadata } from "next";
import { Cormorant_Garamond, Jost, Marcellus } from "next/font/google";
import "./globals.css";
import { Preloader } from "@/components/Preloader";
import { EffectsLayer } from "@/components/EffectsLayer";

const display = Marcellus({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
  display: "swap",
});

const accent = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["italic"],
  variable: "--font-accent",
  display: "swap",
});

const body = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Aura | Handcrafted 22K gold jewellery",
  description:
    "Handcrafted 22K gold jewellery rooted in heritage: antique necklaces and rani haars, temple chokers, jhumkas, bangles, bracelets and cocktail rings.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${display.variable} ${accent.variable} ${body.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <Preloader />
        <EffectsLayer />
        {children}
      </body>
    </html>
  );
}
