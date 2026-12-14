import AboutPageHeader from "../sections/AboutPageHeader.jsx";
import AboutSection2 from "../sections/AboutSection2.jsx";
import StatsSection from "../sections/StatsSection.jsx";
import GlobalMapSection from "../sections/GlobalMapSection.jsx";
import WhyEvernextSection from "../sections/WhyEvernextSection.jsx";
import ClosingCta from "../sections/ClosingCta.jsx";

export default function AboutPage() {
  return (
    <main data-testid={"page-main"}>
      <div data-testid={"about-page"}>
        <AboutPageHeader />
        <AboutSection2 />
        <StatsSection />
        <GlobalMapSection />
        <WhyEvernextSection />
        <ClosingCta />
      </div>
    </main>
  );
}
