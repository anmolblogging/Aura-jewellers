import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { Hero } from "@/components/home/Hero";
import { WordBand } from "@/components/home/WordBand";
import { CategoryIndex } from "@/components/home/CategoryIndex";
import { Showcase } from "@/components/home/Showcase";
import { BridalEdit } from "@/components/home/BridalEdit";
import { PriceExplainer } from "@/components/home/PriceExplainer";
import { CraftJourney } from "@/components/home/CraftJourney";
import { FaqSection } from "@/components/home/FaqSection";
import { ConsultBand } from "@/components/home/ConsultBand";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <WordBand />
        <CategoryIndex />
        <Showcase />
        <BridalEdit />
        <PriceExplainer />
        <CraftJourney />
        <FaqSection />
        <ConsultBand />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
