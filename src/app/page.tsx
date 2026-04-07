import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { IntelligenceAgeSection } from "@/components/IntelligenceAgeSection";
import { AnthropicSpotlight } from "@/components/AnthropicSpotlight";
import { CustomerLogos } from "@/components/CustomerLogos";
import { CustomerStoriesCarousel } from "@/components/CustomerStoriesCarousel";
import { CtaSection } from "@/components/CtaSection";
import { PricingPreview } from "@/components/PricingPreview";
import { StartBuildingCta } from "@/components/StartBuildingCta";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="bg-background-main min-h-screen">
      <Navbar />
      <main>
        <HeroSection />
        <IntelligenceAgeSection />
        <AnthropicSpotlight />
        <CustomerLogos />
        <CustomerStoriesCarousel />
        <CtaSection />
        <PricingPreview />
        <StartBuildingCta />
      </main>
      <Footer />
    </div>
  );
}
