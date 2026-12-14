export default function WhyPrSection() {
  return (
    <section
      data-testid={"why-pr-section"}
      className={"mx-auto max-w-7xl px-5 py-24 sm:px-8 md:py-36"}
    >
      <div className={"mb-14 grid gap-6 md:mb-20 lg:grid-cols-12"}>
        <div className={"lg:col-span-7"}>
          <p className={"eyebrow mb-5"} data-testid={"why-eyebrow"}>
            {"Why PR matters"}
          </p>
          <h2
            className={
              "f-serif text-3xl font-semibold leading-[1.02] tracking-tight text-[var(--cream)] sm:text-5xl lg:text-[3.4rem]"
            }
          >
            {"Ads ask for attention. "}
            <em className={"text-gold"}>{"Press earns it."}</em>
          </h2>
        </div>
        <div className={"lg:col-span-4 lg:col-start-9 lg:self-end"}>
          <p className={"text-base leading-relaxed text-mist md:text-lg"}>
            {
              "A media feature keeps working: in search results, on your profile, in sales conversations and on every share."
            }
          </p>
        </div>
      </div>
      <div
        className={
          "grid gap-px overflow-hidden rounded-md border border-[var(--line)] bg-[var(--line)] sm:grid-cols-2 lg:grid-cols-4"
        }
      >
        <div
          className={
            "group card-glow bg-[#07112a] p-8 transition-colors duration-500 hover:bg-[var(--navy-card)]"
          }
        >
          <p
            className={
              "f-serif text-6xl italic text-[var(--gold)]/40 transition-colors duration-500 group-hover:text-[var(--gold)]"
            }
          >
            {"01"}
          </p>
          <h3
            className={"f-serif mt-8 text-2xl text-[var(--cream)]"}
            data-testid={"why-0"}
          >
            {"Credibility"}
          </h3>
          <p className={"mt-3 text-[15px] leading-relaxed text-mist"}>
            {
              "Being featured says 'others vouch for us' in a way no ad ever can."
            }
          </p>
        </div>
        <div
          className={
            "group card-glow bg-[#07112a] p-8 transition-colors duration-500 hover:bg-[var(--navy-card)]"
          }
        >
          <p
            className={
              "f-serif text-6xl italic text-[var(--gold)]/40 transition-colors duration-500 group-hover:text-[var(--gold)]"
            }
          >
            {"02"}
          </p>
          <h3
            className={"f-serif mt-8 text-2xl text-[var(--cream)]"}
            data-testid={"why-1"}
          >
            {"Trust"}
          </h3>
          <p className={"mt-3 text-[15px] leading-relaxed text-mist"}>
            {
              "Customers, investors and partners trust what they read in the media more than what you say about yourself."
            }
          </p>
        </div>
        <div
          className={
            "group card-glow bg-[#07112a] p-8 transition-colors duration-500 hover:bg-[var(--navy-card)]"
          }
        >
          <p
            className={
              "f-serif text-6xl italic text-[var(--gold)]/40 transition-colors duration-500 group-hover:text-[var(--gold)]"
            }
          >
            {"03"}
          </p>
          <h3
            className={"f-serif mt-8 text-2xl text-[var(--cream)]"}
            data-testid={"why-2"}
          >
            {"Google presence"}
          </h3>
          <p className={"mt-3 text-[15px] leading-relaxed text-mist"}>
            {
              "Published stories rank for your name and brand, so searches lead to proof, not silence."
            }
          </p>
        </div>
        <div
          className={
            "group card-glow bg-[#07112a] p-8 transition-colors duration-500 hover:bg-[var(--navy-card)]"
          }
        >
          <p
            className={
              "f-serif text-6xl italic text-[var(--gold)]/40 transition-colors duration-500 group-hover:text-[var(--gold)]"
            }
          >
            {"04"}
          </p>
          <h3
            className={"f-serif mt-8 text-2xl text-[var(--cream)]"}
            data-testid={"why-3"}
          >
            {"Social proof"}
          </h3>
          <p className={"mt-3 text-[15px] leading-relaxed text-mist"}>
            {
              "'As featured in' becomes content for your website, socials, menus, brochures and pitch decks."
            }
          </p>
        </div>
      </div>
    </section>
  );
}
