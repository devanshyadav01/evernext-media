export default function ProcessSection() {
  return (
    <section
      id={"process"}
      data-testid={"process-section"}
      className={"mx-auto max-w-7xl px-5 py-24 sm:px-8 md:py-36"}
    >
      <div className={"grid gap-14 lg:grid-cols-12"}>
        <div className={"lg:col-span-5"}>
          <div className={"lg:sticky lg:top-32"}>
            <div className={"mb-14 grid gap-6 md:mb-20 lg:grid-cols-12"}>
              <div className={"lg:col-span-7"}>
                <p className={"eyebrow mb-5"} data-testid={"process-eyebrow"}>
                  {"How we work"}
                </p>
                <h2
                  className={
                    "f-serif text-3xl font-semibold leading-[1.02] tracking-tight text-[var(--cream)] sm:text-5xl lg:text-[3.4rem]"
                  }
                >
                  {"From your story to the "}
                  <em className={"text-gold"}>{"headlines"}</em>
                  {", in six steps."}
                </h2>
              </div>
            </div>
            <img
              alt={"Founder speaking at a media interview"}
              loading={"lazy"}
              className={
                "hidden aspect-[4/3] w-full rounded-sm object-cover grayscale-[40%] lg:block"
              }
              src={"/img/speaker.jpg"}
            />
          </div>
        </div>
        <div className={"relative lg:col-span-6 lg:col-start-7"}>
          <div
            className={
              "absolute bottom-0 left-[19px] top-0 w-px bg-[var(--line)]"
            }
          />
          <div
            className={"absolute left-[19px] top-0 w-px bg-[var(--gold)]"}
            style={{ height: "0%" }}
          />
          <div className={"relative pb-14 pl-16 last:pb-0"}>
            <span
              className={
                "f-mono absolute left-0 top-0 grid h-10 w-10 place-items-center rounded-full border border-[var(--gold)] bg-[#07112a] text-xs text-gold"
              }
            >
              {"01"}
            </span>
            <h3
              className={"f-serif text-2xl text-[var(--cream)] sm:text-3xl"}
              data-testid={"process-step-1"}
            >
              {"Discover your story"}
            </h3>
            <p className={"mt-3 max-w-md leading-relaxed text-mist"}>
              {
                "A conversation about your journey, wins and what makes you different. Every brand has a story; we find the one editors want."
              }
            </p>
          </div>
          <div className={"relative pb-14 pl-16 last:pb-0"}>
            <span
              className={
                "f-mono absolute left-0 top-0 grid h-10 w-10 place-items-center rounded-full border border-[var(--gold)] bg-[#07112a] text-xs text-gold"
              }
            >
              {"02"}
            </span>
            <h3
              className={"f-serif text-2xl text-[var(--cream)] sm:text-3xl"}
              data-testid={"process-step-2"}
            >
              {"Craft the angle"}
            </h3>
            <p className={"mt-3 max-w-md leading-relaxed text-mist"}>
              {
                "We shape a news-worthy angle that suits your goals: launch, founder journey, milestone, recognition or expertise."
              }
            </p>
          </div>
          <div className={"relative pb-14 pl-16 last:pb-0"}>
            <span
              className={
                "f-mono absolute left-0 top-0 grid h-10 w-10 place-items-center rounded-full border border-[var(--gold)] bg-[#07112a] text-xs text-gold"
              }
            >
              {"03"}
            </span>
            <h3
              className={"f-serif text-2xl text-[var(--cream)] sm:text-3xl"}
              data-testid={"process-step-3"}
            >
              {"Write & pitch"}
            </h3>
            <p className={"mt-3 max-w-md leading-relaxed text-mist"}>
              {
                "Our writers draft the story in publication style and pitch it to the right media for your audience."
              }
            </p>
          </div>
          <div className={"relative pb-14 pl-16 last:pb-0"}>
            <span
              className={
                "f-mono absolute left-0 top-0 grid h-10 w-10 place-items-center rounded-full border border-[var(--gold)] bg-[#07112a] text-xs text-gold"
              }
            >
              {"04"}
            </span>
            <h3
              className={"f-serif text-2xl text-[var(--cream)] sm:text-3xl"}
              data-testid={"process-step-4"}
            >
              {"Get published"}
            </h3>
            <p className={"mt-3 max-w-md leading-relaxed text-mist"}>
              {
                "Your feature goes live. You get the links, screenshots and the bragging rights."
              }
            </p>
          </div>
          <div className={"relative pb-14 pl-16 last:pb-0"}>
            <span
              className={
                "f-mono absolute left-0 top-0 grid h-10 w-10 place-items-center rounded-full border border-[var(--gold)] bg-[#07112a] text-xs text-gold"
              }
            >
              {"05"}
            </span>
            <h3
              className={"f-serif text-2xl text-[var(--cream)] sm:text-3xl"}
              data-testid={"process-step-5"}
            >
              {"Amplify on social & Google"}
            </h3>
            <p className={"mt-3 max-w-md leading-relaxed text-mist"}>
              {
                "We turn coverage into reels, posts and Google profile updates so it keeps working for you."
              }
            </p>
          </div>
          <div className={"relative pb-14 pl-16 last:pb-0"}>
            <span
              className={
                "f-mono absolute left-0 top-0 grid h-10 w-10 place-items-center rounded-full border border-[var(--gold)] bg-[#07112a] text-xs text-gold"
              }
            >
              {"06"}
            </span>
            <h3
              className={"f-serif text-2xl text-[var(--cream)] sm:text-3xl"}
              data-testid={"process-step-6"}
            >
              {"Share the coverage report"}
            </h3>
            <p className={"mt-3 max-w-md leading-relaxed text-mist"}>
              {
                "A branded report of where you appeared, how it was shared and what to do next."
              }
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
