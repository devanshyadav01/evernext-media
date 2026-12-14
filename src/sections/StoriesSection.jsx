export default function StoriesSection() {
  return (
    <section
      id={"stories"}
      data-testid={"stories-section"}
      className={"bg-[#081430] py-24 md:py-36"}
    >
      <div className={"mx-auto max-w-7xl px-5 sm:px-8"}>
        <div className={"mb-14 grid gap-6 md:mb-20 lg:grid-cols-12"}>
          <div className={"lg:col-span-7"}>
            <p className={"eyebrow mb-5"} data-testid={"stories-eyebrow"}>
              {"The Press Room · Featured stories"}
            </p>
            <h2
              className={
                "f-serif text-3xl font-semibold leading-[1.02] tracking-tight text-[var(--cream)] sm:text-5xl lg:text-[3.4rem]"
              }
            >
              {"Published. Shared. "}
              <em className={"text-gold"}>{"Remembered."}</em>
            </h2>
          </div>
          <div className={"lg:col-span-4 lg:col-start-9 lg:self-end"}>
            <p className={"text-base leading-relaxed text-mist md:text-lg"}>
              {
                "A selection of the stories we've placed for brands and founders. Filter by category to find stories like yours."
              }
            </p>
          </div>
        </div>
        <p className={"text-mist"} data-testid={"stories-empty"}>
          {"New stories are on their way to the press room."}
        </p>
        <a
          data-testid={"stories-view-all-btn"}
          className={
            "mt-14 inline-flex items-center gap-2 rounded-full border border-[var(--gold)] px-6 py-3 text-sm font-semibold text-gold transition-colors hover:bg-[var(--gold)] hover:text-[#07112a]"
          }
          href={"/work"}
        >
          {"See our industry-wise impact "}
          <svg
            xmlns={"http://www.w3.org/2000/svg"}
            width={"24"}
            height={"24"}
            viewBox={"0 0 24 24"}
            fill={"none"}
            stroke={"currentColor"}
            strokeWidth={"2"}
            strokeLinecap={"round"}
            strokeLinejoin={"round"}
            className={"lucide lucide-arrow-up-right h-4 w-4"}
            aria-hidden={"true"}
          >
            <path d={"M7 7h10v10"} />
            <path d={"M7 17 17 7"} />
          </svg>
        </a>
      </div>
    </section>
  );
}
