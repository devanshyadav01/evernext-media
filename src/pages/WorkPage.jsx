import WorkPageHeader from "../sections/WorkPageHeader.jsx";
import ImpactSection from "../sections/ImpactSection.jsx";
import PubLogosSection from "../sections/PubLogosSection.jsx";
import WorkClosingCta from "../sections/WorkClosingCta.jsx";

export default function WorkPage() {
  return (
    <main data-testid={"page-main"}>
      <div data-testid={"work-page"}>
        <WorkPageHeader />
        <ImpactSection />
        <PubLogosSection />
        <WorkClosingCta />
      </div>
    </main>
  );
}
