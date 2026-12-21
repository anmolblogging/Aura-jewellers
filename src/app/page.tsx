import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { Hero } from "@/components/home/Hero";
import { Discover } from "@/components/home/Discover";
import { BridalEdit } from "@/components/home/BridalEdit";
import { Showcase } from "@/components/home/Showcase";
import { Craft } from "@/components/home/Craft";
import { LovedBy } from "@/components/home/LovedBy";
import { Valuation } from "@/components/home/Valuation";
import { FaqSection } from "@/components/home/FaqSection";
import { Closing } from "@/components/home/Closing";

export default function HomePage() {
  return (
    <>
      <Navbar overlay />
      <main className="flex-1">
        <Hero />
        <Discover />
        <BridalEdit />
        <Showcase />
        <Craft />
        <LovedBy />
        <Valuation />
        <FaqSection />
        <Closing />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
