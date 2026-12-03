import { AdvantagesSection } from "@/components/AdvantagesSection";
import { ClosingCtaSection } from "@/components/ClosingCtaSection";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { KprConsultationSection } from "@/components/KprConsultationSection";
import { LocationSection } from "@/components/LocationSection";
import { Navbar } from "@/components/Navbar";
import { SiteVisitProvider } from "@/components/SiteVisitContext";
import { TourNavigator } from "@/components/TourNavigator";
import { UnitTourSection } from "@/components/UnitTourSection";
import { TOUR_CHECKPOINTS } from "@/data/propertyData";

export default function HomePage() {
  return (
    <SiteVisitProvider>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-xl focus:bg-primary focus:px-4 focus:py-2.5 focus:text-sm focus:font-bold focus:text-white focus:shadow-lg"
      >
        Langsung ke konten utama
      </a>

      <Navbar checkpoints={TOUR_CHECKPOINTS} />
      <TourNavigator checkpoints={TOUR_CHECKPOINTS} />

      <main id="main-content" className="min-h-screen bg-background text-on-surface">
        <HeroSection />
        <AdvantagesSection />
        <LocationSection />
        <UnitTourSection />
        <KprConsultationSection />
        <ClosingCtaSection />
      </main>

      <Footer />
    </SiteVisitProvider>
  );
}
