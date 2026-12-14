import HeroSection from "../sections/HeroSection.jsx";
import FeaturedInSection from "../sections/FeaturedInSection.jsx";
import StatsSection from "../sections/StatsSection.jsx";
import ServicesSection from "../sections/ServicesSection.jsx";
import PillarsSection from "../sections/PillarsSection.jsx";
import ClientsSection from "../sections/ClientsSection.jsx";
import StoriesSection from "../sections/StoriesSection.jsx";
import GlobalMapSection from "../sections/GlobalMapSection.jsx";
import IndustriesSection from "../sections/IndustriesSection.jsx";
import ProcessSection from "../sections/ProcessSection.jsx";
import WhyEvernextSection from "../sections/WhyEvernextSection.jsx";
import TestimonialsSection from "../sections/TestimonialsSection.jsx";
import InstaWallSection from "../sections/InstaWallSection.jsx";
import FaqSection from "../sections/FaqSection.jsx";
import ClosingCta from "../sections/ClosingCta.jsx";

export default function HomePage() {
  return (
    <main data-testid={"page-main"}>
      <div data-testid={"home-page"}>
        <HeroSection />
        <FeaturedInSection />
        <StatsSection />
        <ServicesSection />
        <PillarsSection />
        <ClientsSection />
        <StoriesSection />
        <GlobalMapSection />
        <IndustriesSection />
        <ProcessSection />
        <WhyEvernextSection />
        <TestimonialsSection />
        <InstaWallSection />
        <FaqSection />
        <ClosingCta />
      </div>
    </main>
  );
}
