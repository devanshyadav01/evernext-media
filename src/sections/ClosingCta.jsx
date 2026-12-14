export default function ClosingCta() {
  return (
    <section
      data-testid={"closing-cta"}
      className={
        "relative overflow-hidden border-y border-[var(--line)] bg-[var(--gold)] py-20 text-[#07112a] md:py-28"
      }
    >
      <div
        className={
          "mx-auto flex max-w-7xl flex-col items-start gap-10 px-5 sm:px-8 lg:flex-row lg:items-end lg:justify-between"
        }
      >
        <div className={""}>
          <p className={"f-mono text-xs uppercase tracking-[0.28em]"}>
            {"Free consultation → Custom proposal → Pilot project"}
          </p>
          <h2
            className={
              "f-serif mt-5 max-w-3xl text-4xl leading-[1.05] sm:text-5xl lg:text-6xl"
            }
          >
            {"Your 360° marketing transformation starts here."}
          </h2>
        </div>
        <div className={"flex flex-wrap gap-4"}>
          <a
            data-testid={"closing-get-featured-btn"}
            className={
              "btn-shine inline-flex items-center gap-2 rounded-full bg-[#07112a] px-7 py-4 font-semibold text-[var(--gold)] transition-transform hover:-translate-y-0.5"
            }
            href={"/get-featured"}
          >
            {"Get Featured "}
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
          <a
            data-testid={"closing-contact-btn"}
            className={
              "inline-flex items-center gap-2 rounded-full border border-[#07112a] px-7 py-4 font-semibold transition-colors hover:bg-[#07112a] hover:text-[var(--gold)]"
            }
            href={"/contact"}
          >
            {"Book a free consultation"}
          </a>
        </div>
      </div>
    </section>
  );
}
