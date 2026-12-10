import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { IntroductionSection } from "@/components/IntroductionSection";
import { NewInSection } from "@/components/NewInSection";
import { CollectionsSection } from "@/components/CollectionsSection";
import { FilmSection } from "@/components/FilmSection";
import { CraftSection } from "@/components/CraftSection";
import { WatchesSection } from "@/components/WatchesSection";
import { JournalSection } from "@/components/JournalSection";
import { ServicesSection } from "@/components/ServicesSection";
import { ClosingSection } from "@/components/ClosingSection";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <IntroductionSection />
        <NewInSection />
        <CollectionsSection />
        <FilmSection />
        <CraftSection />
        <WatchesSection />
        <JournalSection />
        <ServicesSection />
        <ClosingSection />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
