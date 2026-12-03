import HeroSection from "@/components/HeroSection";
import PotSection from "@/components/PotSection";
import QualitesSection from "@/components/QualitesSection";
import RecetteSection from "@/components/RecetteSection";
import AvisSection from "@/components/AvisSection";
import CommandeSection from "@/components/CommandeSection";
import FooterSection from "@/components/FooterSection";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <PotSection />
      <QualitesSection />
      <RecetteSection />
      <AvisSection />
      <CommandeSection />
      <FooterSection />
    </main>
  );
}
