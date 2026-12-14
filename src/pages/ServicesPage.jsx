import ServicesPageHeader from "../sections/ServicesPageHeader.jsx";
import ServicesSection2 from "../sections/ServicesSection2.jsx";
import WhyEvernextSection from "../sections/WhyEvernextSection.jsx";
import ClosingCta from "../sections/ClosingCta.jsx";

export default function ServicesPage() {
  return (
    <main data-testid={"page-main"}>
      <div data-testid={"services-page"}>
        <ServicesPageHeader />
        <ServicesSection2 />
        <WhyEvernextSection />
        <ClosingCta />
      </div>
    </main>
  );
}
