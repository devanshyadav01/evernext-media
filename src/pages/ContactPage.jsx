import ContactSection from "../sections/ContactSection.jsx";

export default function ContactPage() {
  return (
    <main data-testid={"page-main"}>
      <div data-testid={"contact-page"} className={"pt-16"}>
        <ContactSection />
      </div>
    </main>
  );
}
