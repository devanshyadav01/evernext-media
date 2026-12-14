import PrPageHeader from "../sections/PrPageHeader.jsx";
import FeaturedInSection from "../sections/FeaturedInSection.jsx";
import ServicesSection from "../sections/ServicesSection.jsx";
import AudienceSection from "../sections/AudienceSection.jsx";
import WhyPrSection from "../sections/WhyPrSection.jsx";
import ProcessSection from "../sections/ProcessSection.jsx";
import PackagesSection from "../sections/PackagesSection.jsx";
import FaqSection from "../sections/FaqSection.jsx";
import PrClosingCta from "../sections/PrClosingCta.jsx";

export default function PrPage() {
  return (
    <main data-testid={"page-main"}>
      <div data-testid={"pr-page"}>
        <PrPageHeader />
        <FeaturedInSection />
        <ServicesSection />
        <AudienceSection />
        <WhyPrSection />
        <ProcessSection />
        <PackagesSection />
        <FaqSection />
        <PrClosingCta />
      </div>
    </main>
  );
}
