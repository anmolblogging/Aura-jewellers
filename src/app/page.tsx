import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Marquee } from "@/components/home/Marquee";
import { Showcase } from "@/components/home/Showcase";
import { Hero } from "@/components/vintage/Hero";
import { About } from "@/components/vintage/About";
import { Vault } from "@/components/vintage/Vault";
import { FourCs } from "@/components/vintage/FourCs";
import { PriceStamp } from "@/components/vintage/PriceStamp";
import { Notes } from "@/components/vintage/Notes";
import { Faq } from "@/components/vintage/Faq";
import { Preloader } from "@/components/Preloader";

export default function HomePage() {
  return (
    <>
      <Preloader />
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Marquee />
        <About />
        <FourCs />
        <Vault />
        <Showcase />
        <PriceStamp />
        <Notes />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
