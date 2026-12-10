import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Preloader } from "@/components/Preloader";
import { EffectsLayer } from "@/components/EffectsLayer";

export const metadata: Metadata = {
  title: "Aura | Fine jewellery and watches, Dubai",
  description:
    "Pearls, diamonds and hand-worked gold from our workshop on Al Wasl Road, and independent watches made for us in the Jura.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" crossOrigin="anonymous" />
        <link
          href="https://api.fontshare.com/v2/css?f[]=zodiak@300,400,700,300i,400i,700i&f[]=switzer@400,500,700,400i,500i,700i&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col">
        <ThemeProvider>
          <Preloader />
          <EffectsLayer />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
