export default function FeaturedInSection() {
  return (
    <section
      data-testid={"featured-in-section"}
      className={"border-y border-[var(--line)] bg-[#081430] py-10"}
    >
      <div
        className={
          "mx-auto mb-6 flex max-w-7xl items-center gap-4 px-5 sm:px-8"
        }
      >
        <p className={"eyebrow"}>{"As featured in"}</p>
        <span className={"h-px flex-1 bg-[var(--line)]"} />
      </div>
      <div className={"marquee-wrap mask-x overflow-hidden"}>
        <div className={"marquee-track"} data-testid={"featured-marquee-track"}>
          <span className={"flex items-center whitespace-nowrap"}>
            <span
              className={
                "f-serif px-8 text-2xl italic text-[var(--cream)]/85 transition-colors hover:text-[var(--gold)] sm:text-4xl"
              }
            >
              {"[National News Portal]"}
            </span>
            <svg
              viewBox={"0 0 10 10"}
              className={"h-2.5 w-2.5 text-gold"}
              aria-hidden={"true"}
            >
              <path
                d={"M5 0l1.2 3.8L10 5 6.2 6.2 5 10 3.8 6.2 0 5l3.8-1.2z"}
                fill={"currentColor"}
              />
            </svg>
          </span>
          <span className={"flex items-center whitespace-nowrap"}>
            <span
              className={
                "f-serif px-8 text-2xl italic text-[var(--cream)]/85 transition-colors hover:text-[var(--gold)] sm:text-4xl"
              }
            >
              {"[Business Magazine]"}
            </span>
            <svg
              viewBox={"0 0 10 10"}
              className={"h-2.5 w-2.5 text-gold"}
              aria-hidden={"true"}
            >
              <path
                d={"M5 0l1.2 3.8L10 5 6.2 6.2 5 10 3.8 6.2 0 5l3.8-1.2z"}
                fill={"currentColor"}
              />
            </svg>
          </span>
          <span className={"flex items-center whitespace-nowrap"}>
            <span
              className={
                "f-serif px-8 text-2xl italic text-[var(--cream)]/85 transition-colors hover:text-[var(--gold)] sm:text-4xl"
              }
            >
              {"[Startup Journal]"}
            </span>
            <svg
              viewBox={"0 0 10 10"}
              className={"h-2.5 w-2.5 text-gold"}
              aria-hidden={"true"}
            >
              <path
                d={"M5 0l1.2 3.8L10 5 6.2 6.2 5 10 3.8 6.2 0 5l3.8-1.2z"}
                fill={"currentColor"}
              />
            </svg>
          </span>
          <span className={"flex items-center whitespace-nowrap"}>
            <span
              className={
                "f-serif px-8 text-2xl italic text-[var(--cream)]/85 transition-colors hover:text-[var(--gold)] sm:text-4xl"
              }
            >
              {"[Lifestyle Weekly]"}
            </span>
            <svg
              viewBox={"0 0 10 10"}
              className={"h-2.5 w-2.5 text-gold"}
              aria-hidden={"true"}
            >
              <path
                d={"M5 0l1.2 3.8L10 5 6.2 6.2 5 10 3.8 6.2 0 5l3.8-1.2z"}
                fill={"currentColor"}
              />
            </svg>
          </span>
          <span className={"flex items-center whitespace-nowrap"}>
            <span
              className={
                "f-serif px-8 text-2xl italic text-[var(--cream)]/85 transition-colors hover:text-[var(--gold)] sm:text-4xl"
              }
            >
              {"[Regional Daily]"}
            </span>
            <svg
              viewBox={"0 0 10 10"}
              className={"h-2.5 w-2.5 text-gold"}
              aria-hidden={"true"}
            >
              <path
                d={"M5 0l1.2 3.8L10 5 6.2 6.2 5 10 3.8 6.2 0 5l3.8-1.2z"}
                fill={"currentColor"}
              />
            </svg>
          </span>
          <span className={"flex items-center whitespace-nowrap"}>
            <span
              className={
                "f-serif px-8 text-2xl italic text-[var(--cream)]/85 transition-colors hover:text-[var(--gold)] sm:text-4xl"
              }
            >
              {"[National News Portal]"}
            </span>
            <svg
              viewBox={"0 0 10 10"}
              className={"h-2.5 w-2.5 text-gold"}
              aria-hidden={"true"}
            >
              <path
                d={"M5 0l1.2 3.8L10 5 6.2 6.2 5 10 3.8 6.2 0 5l3.8-1.2z"}
                fill={"currentColor"}
              />
            </svg>
          </span>
          <span className={"flex items-center whitespace-nowrap"}>
            <span
              className={
                "f-serif px-8 text-2xl italic text-[var(--cream)]/85 transition-colors hover:text-[var(--gold)] sm:text-4xl"
              }
            >
              {"[Business Magazine]"}
            </span>
            <svg
              viewBox={"0 0 10 10"}
              className={"h-2.5 w-2.5 text-gold"}
              aria-hidden={"true"}
            >
              <path
                d={"M5 0l1.2 3.8L10 5 6.2 6.2 5 10 3.8 6.2 0 5l3.8-1.2z"}
                fill={"currentColor"}
              />
            </svg>
          </span>
          <span className={"flex items-center whitespace-nowrap"}>
            <span
              className={
                "f-serif px-8 text-2xl italic text-[var(--cream)]/85 transition-colors hover:text-[var(--gold)] sm:text-4xl"
              }
            >
              {"[Startup Journal]"}
            </span>
            <svg
              viewBox={"0 0 10 10"}
              className={"h-2.5 w-2.5 text-gold"}
              aria-hidden={"true"}
            >
              <path
                d={"M5 0l1.2 3.8L10 5 6.2 6.2 5 10 3.8 6.2 0 5l3.8-1.2z"}
                fill={"currentColor"}
              />
            </svg>
          </span>
          <span className={"flex items-center whitespace-nowrap"}>
            <span
              className={
                "f-serif px-8 text-2xl italic text-[var(--cream)]/85 transition-colors hover:text-[var(--gold)] sm:text-4xl"
              }
            >
              {"[Lifestyle Weekly]"}
            </span>
            <svg
              viewBox={"0 0 10 10"}
              className={"h-2.5 w-2.5 text-gold"}
              aria-hidden={"true"}
            >
              <path
                d={"M5 0l1.2 3.8L10 5 6.2 6.2 5 10 3.8 6.2 0 5l3.8-1.2z"}
                fill={"currentColor"}
              />
            </svg>
          </span>
          <span className={"flex items-center whitespace-nowrap"}>
            <span
              className={
                "f-serif px-8 text-2xl italic text-[var(--cream)]/85 transition-colors hover:text-[var(--gold)] sm:text-4xl"
              }
            >
              {"[Regional Daily]"}
            </span>
            <svg
              viewBox={"0 0 10 10"}
              className={"h-2.5 w-2.5 text-gold"}
              aria-hidden={"true"}
            >
              <path
                d={"M5 0l1.2 3.8L10 5 6.2 6.2 5 10 3.8 6.2 0 5l3.8-1.2z"}
                fill={"currentColor"}
              />
            </svg>
          </span>
        </div>
      </div>
    </section>
  );
}
