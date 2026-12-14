import ClientsPageHeader from "../sections/ClientsPageHeader.jsx";
import ClientsClientsSection from "../sections/ClientsClientsSection.jsx";
import ClientsIndustriesSection from "../sections/ClientsIndustriesSection.jsx";
import ClosingCta from "../sections/ClosingCta.jsx";

export default function ClientsPage() {
  return (
    <main data-testid={"page-main"}>
      <div data-testid={"clients-page"}>
        <ClientsPageHeader />
        <ClientsClientsSection />
        <ClientsIndustriesSection />
        <ClosingCta />
      </div>
    </main>
  );
}
