export default function PackagesSection() {
  return (
    <section
      id={"packages"}
      data-testid={"packages-section"}
      className={"mx-auto max-w-7xl px-5 py-24 sm:px-8 md:py-36"}
    >
      <div className={"mb-14 grid gap-6 md:mb-20 lg:grid-cols-12"}>
        <div className={"lg:col-span-7"}>
          <p className={"eyebrow mb-5"} data-testid={"packages-eyebrow"}>
            {"PR packages"}
          </p>
          <h2
            className={
              "f-serif text-3xl font-semibold leading-[1.02] tracking-tight text-[var(--cream)] sm:text-5xl lg:text-[3.4rem]"
            }
          >
            {"Choose how loudly you want to be "}
            <em className={"text-gold"}>{"heard"}</em>
            {"."}
          </h2>
        </div>
        <div className={"lg:col-span-4 lg:col-start-9 lg:self-end"}>
          <p className={"text-base leading-relaxed text-mist md:text-lg"}>
            {
              "Every brand is different, so every package is tailored. Tell us your goals and we'll share pricing that fits."
            }
          </p>
        </div>
      </div>
      <div className={"grid gap-5 lg:grid-cols-3"}>
        <div
          className={
            "relative flex flex-col rounded-md border p-8 transition-transform duration-500 hover:-translate-y-1 sm:p-10 border-[var(--line)] bg-[#07112a]"
          }
        >
          <h3
            className={"f-serif text-3xl text-[var(--cream)]"}
            data-testid={"package-0-name"}
          >
            {"Starter Feature"}
          </h3>
          <p className={"mt-2 text-sm text-mist"}>
            {"For brands getting their first media mention"}
          </p>
          <p
            className={
              "f-serif mt-8 border-y border-[var(--line)] py-5 text-xl italic text-gold"
            }
          >
            {"Contact for pricing"}
          </p>
          <ul className={"mt-6 space-y-3"}>
            <li className={"flex gap-3 text-[15px] text-[var(--cream)]/90"}>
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
                className={
                  "lucide lucide-check mt-0.5 h-4 w-4 shrink-0 text-gold"
                }
                aria-hidden={"true"}
              >
                <path d={"M20 6 9 17l-5-5"} />
              </svg>
              {"1 media feature"}
            </li>
            <li className={"flex gap-3 text-[15px] text-[var(--cream)]/90"}>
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
                className={
                  "lucide lucide-check mt-0.5 h-4 w-4 shrink-0 text-gold"
                }
                aria-hidden={"true"}
              >
                <path d={"M20 6 9 17l-5-5"} />
              </svg>
              {"Story angle & writing"}
            </li>
            <li className={"flex gap-3 text-[15px] text-[var(--cream)]/90"}>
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
                className={
                  "lucide lucide-check mt-0.5 h-4 w-4 shrink-0 text-gold"
                }
                aria-hidden={"true"}
              >
                <path d={"M20 6 9 17l-5-5"} />
              </svg>
              {"Publication links & assets"}
            </li>
            <li className={"flex gap-3 text-[15px] text-[var(--cream)]/90"}>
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
                className={
                  "lucide lucide-check mt-0.5 h-4 w-4 shrink-0 text-gold"
                }
                aria-hidden={"true"}
              >
                <path d={"M20 6 9 17l-5-5"} />
              </svg>
              {"Social media creatives for sharing"}
            </li>
          </ul>
          <a
            data-testid={"package-0-cta"}
            className={
              "mt-10 inline-flex justify-center rounded-full px-6 py-3.5 text-sm font-semibold transition-[background-color,color] duration-300 border border-[var(--gold)] text-gold hover:bg-[var(--gold)] hover:text-[#07112a]"
            }
            href={"/get-featured"}
          >
            {"Get a quote"}
          </a>
        </div>
        <div
          className={
            "relative flex flex-col rounded-md border p-8 transition-transform duration-500 hover:-translate-y-1 sm:p-10 border-[var(--gold)] bg-[var(--navy-card)]"
          }
        >
          <span
            className={
              "f-mono absolute -top-3 left-8 bg-[var(--gold)] px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-[#07112a]"
            }
          >
            {"Most chosen"}
          </span>
          <h3
            className={"f-serif text-3xl text-[var(--cream)]"}
            data-testid={"package-1-name"}
          >
            {"Story Pack"}
          </h3>
          <p className={"mt-2 text-sm text-mist"}>
            {"For brands ready to build a media presence"}
          </p>
          <p
            className={
              "f-serif mt-8 border-y border-[var(--line)] py-5 text-xl italic text-gold"
            }
          >
            {"Contact for pricing"}
          </p>
          <ul className={"mt-6 space-y-3"}>
            <li className={"flex gap-3 text-[15px] text-[var(--cream)]/90"}>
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
                className={
                  "lucide lucide-check mt-0.5 h-4 w-4 shrink-0 text-gold"
                }
                aria-hidden={"true"}
              >
                <path d={"M20 6 9 17l-5-5"} />
              </svg>
              {"Multiple media features & stories"}
            </li>
            <li className={"flex gap-3 text-[15px] text-[var(--cream)]/90"}>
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
                className={
                  "lucide lucide-check mt-0.5 h-4 w-4 shrink-0 text-gold"
                }
                aria-hidden={"true"}
              >
                <path d={"M20 6 9 17l-5-5"} />
              </svg>
              {"Founder profile / interview"}
            </li>
            <li className={"flex gap-3 text-[15px] text-[var(--cream)]/90"}>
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
                className={
                  "lucide lucide-check mt-0.5 h-4 w-4 shrink-0 text-gold"
                }
                aria-hidden={"true"}
              >
                <path d={"M20 6 9 17l-5-5"} />
              </svg>
              {"Press release writing"}
            </li>
            <li className={"flex gap-3 text-[15px] text-[var(--cream)]/90"}>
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
                className={
                  "lucide lucide-check mt-0.5 h-4 w-4 shrink-0 text-gold"
                }
                aria-hidden={"true"}
              >
                <path d={"M20 6 9 17l-5-5"} />
              </svg>
              {"Social & Google amplification"}
            </li>
            <li className={"flex gap-3 text-[15px] text-[var(--cream)]/90"}>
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
                className={
                  "lucide lucide-check mt-0.5 h-4 w-4 shrink-0 text-gold"
                }
                aria-hidden={"true"}
              >
                <path d={"M20 6 9 17l-5-5"} />
              </svg>
              {"Coverage report"}
            </li>
          </ul>
          <a
            data-testid={"package-1-cta"}
            className={
              "mt-10 inline-flex justify-center rounded-full px-6 py-3.5 text-sm font-semibold transition-[background-color,color] duration-300 bg-[var(--gold)] text-[#07112a] hover:bg-[var(--gold-bright)]"
            }
            href={"/get-featured"}
          >
            {"Get a quote"}
          </a>
        </div>
        <div
          className={
            "relative flex flex-col rounded-md border p-8 transition-transform duration-500 hover:-translate-y-1 sm:p-10 border-[var(--line)] bg-[#07112a]"
          }
        >
          <h3
            className={"f-serif text-3xl text-[var(--cream)]"}
            data-testid={"package-2-name"}
          >
            {"360° PR Premium"}
          </h3>
          <p className={"mt-2 text-sm text-mist"}>
            {"For leaders who want ongoing visibility"}
          </p>
          <p
            className={
              "f-serif mt-8 border-y border-[var(--line)] py-5 text-xl italic text-gold"
            }
          >
            {"Contact for pricing"}
          </p>
          <ul className={"mt-6 space-y-3"}>
            <li className={"flex gap-3 text-[15px] text-[var(--cream)]/90"}>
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
                className={
                  "lucide lucide-check mt-0.5 h-4 w-4 shrink-0 text-gold"
                }
                aria-hidden={"true"}
              >
                <path d={"M20 6 9 17l-5-5"} />
              </svg>
              {"Ongoing monthly PR"}
            </li>
            <li className={"flex gap-3 text-[15px] text-[var(--cream)]/90"}>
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
                className={
                  "lucide lucide-check mt-0.5 h-4 w-4 shrink-0 text-gold"
                }
                aria-hidden={"true"}
              >
                <path d={"M20 6 9 17l-5-5"} />
              </svg>
              {"Features, profiles & recognition lists"}
            </li>
            <li className={"flex gap-3 text-[15px] text-[var(--cream)]/90"}>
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
                className={
                  "lucide lucide-check mt-0.5 h-4 w-4 shrink-0 text-gold"
                }
                aria-hidden={"true"}
              >
                <path d={"M20 6 9 17l-5-5"} />
              </svg>
              {"Digital PR & reputation building"}
            </li>
            <li className={"flex gap-3 text-[15px] text-[var(--cream)]/90"}>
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
                className={
                  "lucide lucide-check mt-0.5 h-4 w-4 shrink-0 text-gold"
                }
                aria-hidden={"true"}
              >
                <path d={"M20 6 9 17l-5-5"} />
              </svg>
              {"GBP, social & reels support"}
            </li>
            <li className={"flex gap-3 text-[15px] text-[var(--cream)]/90"}>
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
                className={
                  "lucide lucide-check mt-0.5 h-4 w-4 shrink-0 text-gold"
                }
                aria-hidden={"true"}
              >
                <path d={"M20 6 9 17l-5-5"} />
              </svg>
              {"Monthly branded coverage report"}
            </li>
            <li className={"flex gap-3 text-[15px] text-[var(--cream)]/90"}>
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
                className={
                  "lucide lucide-check mt-0.5 h-4 w-4 shrink-0 text-gold"
                }
                aria-hidden={"true"}
              >
                <path d={"M20 6 9 17l-5-5"} />
              </svg>
              {"Dedicated account manager"}
            </li>
          </ul>
          <a
            data-testid={"package-2-cta"}
            className={
              "mt-10 inline-flex justify-center rounded-full px-6 py-3.5 text-sm font-semibold transition-[background-color,color] duration-300 border border-[var(--gold)] text-gold hover:bg-[var(--gold)] hover:text-[#07112a]"
            }
            href={"/get-featured"}
          >
            {"Get a quote"}
          </a>
        </div>
      </div>
    </section>
  );
}
