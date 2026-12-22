import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Preloader } from "@/components/Preloader";
import { DiamondHero } from "@/components/diamond/Hero";
import { FourCs } from "@/components/diamond/FourCs";
import { Shapes } from "@/components/diamond/Shapes";
import { Expressions } from "@/components/diamond/Expressions";
import { Collection } from "@/components/diamond/Collection";
import { DiamondCraft } from "@/components/diamond/Craft";
import { AmbarWoman } from "@/components/diamond/AmbarWoman";

export default function HomePage() {
  return (
    <>
      <Preloader />
      <Navbar />
      <main className="flex-1">
        <DiamondHero />
        <FourCs />
        <Shapes />
        <Expressions />
        <Collection />
        <DiamondCraft />
        <AmbarWoman />
      </main>
      <Footer />
    </>
  );
}
