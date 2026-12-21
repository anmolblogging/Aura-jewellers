import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import { EffectsLayer } from "@/components/EffectsLayer";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-display",
  display: "swap",
});

const body = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ambar House | Handcrafted 22K gold jewellery",
  description:
    "Antique temple jewellery in 22 karat gold: necklaces, rani haars, jhumkas, rings, bracelets and bangles, made by hand and hallmarked.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <EffectsLayer />
        {children}
      </body>
    </html>
  );
}
