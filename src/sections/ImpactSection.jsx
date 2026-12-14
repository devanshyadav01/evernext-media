import CountUp from "./CountUp.jsx";

export default function ImpactSection() {
  return (
    <section
      className={"mx-auto max-w-7xl px-5 pb-8 sm:px-8"}
      data-testid={"impact-section"}
    >
      <div
        className={
          "grid gap-px overflow-hidden rounded-md border border-[var(--line)] bg-[var(--line)] sm:grid-cols-2 lg:grid-cols-4"
        }
      >
        <div className={"bg-[#07112a] p-8 sm:p-10"}>
          <p
            className={"f-serif text-6xl text-gold sm:text-7xl"}
            data-testid={"impact-hospitality"}
          >
            <CountUp value={1100} suffix="+" />
          </p>
          <p className={"mt-4 font-semibold text-[var(--cream)]"}>
            {"Media features in Hospitality & F&B"}
          </p>
          <p className={"mt-2 text-sm leading-relaxed text-mist"}>
            {
              "Restaurants, cafes, caterers and nightlife brands across Delhi NCR and Mumbai."
            }
          </p>
        </div>
        <div className={"bg-[#07112a] p-8 sm:p-10"}>
          <p
            className={"f-serif text-6xl text-gold sm:text-7xl"}
            data-testid={"impact-real-estate"}
          >
            <CountUp value={800} suffix="+" />
          </p>
          <p className={"mt-4 font-semibold text-[var(--cream)]"}>
            {"Features in Real Estate"}
          </p>
          <p className={"mt-2 text-sm leading-relaxed text-mist"}>
            {
              "Developers, projects and investment stories, from Gurugram to Mumbai."
            }
          </p>
        </div>
        <div className={"bg-[#07112a] p-8 sm:p-10"}>
          <p
            className={"f-serif text-6xl text-gold sm:text-7xl"}
            data-testid={"impact-leadership"}
          >
            <CountUp value={500} suffix="+" />
          </p>
          <p className={"mt-4 font-semibold text-[var(--cream)]"}>
            {"Leadership Stories"}
          </p>
          <p className={"mt-2 text-sm leading-relaxed text-mist"}>
            {
              "Founders, CEOs and business leaders positioned in national media."
            }
          </p>
        </div>
        <div className={"bg-[#07112a] p-8 sm:p-10"}>
          <p
            className={"f-serif text-6xl text-gold sm:text-7xl"}
            data-testid={"impact-doctors"}
          >
            <CountUp value={300} suffix="+" />
          </p>
          <p className={"mt-4 font-semibold text-[var(--cream)]"}>
            {"Features for Doctors & Clinics"}
          </p>
          <p className={"mt-2 text-sm leading-relaxed text-mist"}>
            {
              "Healthcare specialists and clinics building patient trust through press."
            }
          </p>
        </div>
      </div>
    </section>
  );
}
