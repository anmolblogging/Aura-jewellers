import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { Hero } from "@/components/home/Hero";
import { Collection } from "@/components/home/Collection";
import { BridalEdit } from "@/components/home/BridalEdit";
import { Showcase } from "@/components/home/Showcase";
import { Craft } from "@/components/home/Craft";
import { Valuation } from "@/components/home/Valuation";
import { FaqSection } from "@/components/home/FaqSection";
import { Closing } from "@/components/home/Closing";

export default function HomePage() {
  return (
    <>
      <Navbar overlay />
      <main className="flex-1">
        <Hero />
        <Collection />
        <BridalEdit />
        <Showcase />
        <Craft />
        <Valuation />
        <FaqSection />
        <Closing />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
