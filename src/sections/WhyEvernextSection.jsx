export default function WhyEvernextSection() {
  return (
    <section
      data-testid={"why-evernext-section"}
      className={"mx-auto max-w-7xl px-5 py-24 sm:px-8 md:py-32"}
    >
      <div className={"mb-14 grid gap-6 md:mb-20 lg:grid-cols-12"}>
        <div className={"lg:col-span-7"}>
          <p className={"eyebrow mb-5"} data-testid={"why-en-eyebrow"}>
            {"Why EverNext"}
          </p>
          <h2
            className={
              "f-serif text-3xl font-semibold leading-[1.02] tracking-tight text-[var(--cream)] sm:text-5xl lg:text-[3.4rem]"
            }
          >
            {"One partner. "}
            <em className={"text-gold"}>{"Infinite possibilities."}</em>
          </h2>
        </div>
      </div>
      <div className={"grid gap-5 sm:grid-cols-2 lg:grid-cols-4"}>
        <div
          className={
            "card-glow rounded-md border border-[var(--line)] bg-white/[0.03] p-7 backdrop-blur-md"
          }
        >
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
            className={"lucide lucide-layers h-6 w-6 text-gold"}
            aria-hidden={"true"}
          >
            <path
              d={
                "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"
              }
            />
            <path
              d={
                "M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"
              }
            />
            <path
              d={
                "M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"
              }
            />
          </svg>
          <h3
            className={"f-serif mt-8 text-2xl text-[var(--cream)]"}
            data-testid={"why-en-0"}
          >
            {"Integrated Approach"}
          </h3>
          <p className={"mt-3 text-sm leading-relaxed text-mist"}>
            {
              "PR, digital, on-ground and retail, planned together so every channel amplifies the other."
            }
          </p>
        </div>
        <div
          className={
            "card-glow rounded-md border border-[var(--line)] bg-white/[0.03] p-7 backdrop-blur-md"
          }
        >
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
            className={"lucide lucide-user-round h-6 w-6 text-gold"}
            aria-hidden={"true"}
          >
            <circle cx={"12"} cy={"8"} r={"5"} />
            <path d={"M20 21a8 8 0 0 0-16 0"} />
          </svg>
          <h3
            className={"f-serif mt-8 text-2xl text-[var(--cream)]"}
            data-testid={"why-en-1"}
          >
            {"Single Point of Contact"}
          </h3>
          <p className={"mt-3 text-sm leading-relaxed text-mist"}>
            {
              "One partner, one team, one conversation for every marketing need."
            }
          </p>
        </div>
        <div
          className={
            "card-glow rounded-md border border-[var(--line)] bg-white/[0.03] p-7 backdrop-blur-md"
          }
        >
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
            className={"lucide lucide-chart-line h-6 w-6 text-gold"}
            aria-hidden={"true"}
          >
            <path d={"M3 3v16a2 2 0 0 0 2 2h16"} />
            <path d={"m19 9-5 5-4-4-3 3"} />
          </svg>
          <h3
            className={"f-serif mt-8 text-2xl text-[var(--cream)]"}
            data-testid={"why-en-2"}
          >
            {"Data-Driven Results"}
          </h3>
          <p className={"mt-3 text-sm leading-relaxed text-mist"}>
            {"Clear reporting on what moved, what worked and what we do next."}
          </p>
        </div>
        <div
          className={
            "card-glow rounded-md border border-[var(--line)] bg-white/[0.03] p-7 backdrop-blur-md"
          }
        >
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
            className={"lucide lucide-expand h-6 w-6 text-gold"}
            aria-hidden={"true"}
          >
            <path d={"m15 15 6 6"} />
            <path d={"m15 9 6-6"} />
            <path d={"M21 16v5h-5"} />
            <path d={"M21 8V3h-5"} />
            <path d={"M3 16v5h5"} />
            <path d={"m3 21 6-6"} />
            <path d={"M3 8V3h5"} />
            <path d={"M9 9 3 3"} />
          </svg>
          <h3
            className={"f-serif mt-8 text-2xl text-[var(--cream)]"}
            data-testid={"why-en-3"}
          >
            {"Scalable Solutions"}
          </h3>
          <p className={"mt-3 text-sm leading-relaxed text-mist"}>
            {
              "Start with one pillar, grow into a full 360° programme as you scale."
            }
          </p>
        </div>
      </div>
      <div
        className={
          "mt-16 grid gap-px overflow-hidden rounded-md border border-[var(--line)] bg-[var(--line)] md:grid-cols-3"
        }
        data-testid={"engagement-path"}
      >
        <div className={"relative bg-[#07112a] p-8"}>
          <p className={"f-mono text-xs uppercase tracking-[0.2em] text-gold"}>
            {"Step 1"}
          </p>
          <p className={"f-serif mt-3 text-2xl text-[var(--cream)]"}>
            {"Free Consultation"}
          </p>
          <p className={"mt-2 text-sm text-mist"}>
            {"We understand your brand, goals and gaps."}
          </p>
        </div>
        <div className={"relative bg-[#07112a] p-8"}>
          <p className={"f-mono text-xs uppercase tracking-[0.2em] text-gold"}>
            {"Step 2"}
          </p>
          <p className={"f-serif mt-3 text-2xl text-[var(--cream)]"}>
            {"Custom Proposal"}
          </p>
          <p className={"mt-2 text-sm text-mist"}>
            {"A tailored plan across the pillars you need."}
          </p>
        </div>
        <div className={"relative bg-[#07112a] p-8"}>
          <p className={"f-mono text-xs uppercase tracking-[0.2em] text-gold"}>
            {"Step 3"}
          </p>
          <p className={"f-serif mt-3 text-2xl text-[var(--cream)]"}>
            {"Pilot Project"}
          </p>
          <p className={"mt-2 text-sm text-mist"}>
            {"Prove the value fast, then scale with confidence."}
          </p>
        </div>
      </div>
    </section>
  );
}
