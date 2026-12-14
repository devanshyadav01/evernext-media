export default function PrPageHeader() {
  return (
    <section
      data-testid={"pr-page-header"}
      className={"relative overflow-hidden pb-16 pt-36 sm:pt-44 md:pb-24"}
    >
      <div
        aria-hidden={"true"}
        className={
          "pointer-events-none absolute -right-40 -top-20 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(201,162,74,0.14),transparent_65%)] blur-2xl"
        }
      />
      <div className={"relative mx-auto max-w-7xl px-5 sm:px-8"}>
        <p className={"eyebrow mb-6 flex items-center gap-3"}>
          <span className={"h-px w-10 bg-[var(--gold)]"} />
          {"Pillar 01 · Public Relations"}
        </p>
        <h1
          className={
            "f-serif max-w-5xl text-[2.6rem] font-medium leading-[1.03] tracking-tight text-[var(--cream)] sm:text-6xl lg:text-7xl"
          }
        >
          <span className={"block overflow-hidden pb-[0.08em]"}>
            <span className={"block"}>{"Your story,"}</span>
          </span>
          <span className={"block overflow-hidden pb-[0.08em]"}>
            <span className={"block"}>
              {"in the "}
              <em className={"text-gold"}>{"headlines."}</em>
            </span>
          </span>
        </h1>
        <p
          className={
            "mt-8 max-w-2xl text-base leading-relaxed text-mist sm:text-lg"
          }
        >
          {
            "Media features, brand stories and founder profiles in leading publications, backed by media relations, thought leadership and reputation care."
          }
        </p>
        <div className={"mt-10 flex flex-wrap gap-2"}>
          <span
            className={
              "rounded-full border border-[var(--line)] px-3 py-1.5 text-sm text-mist"
            }
          >
            {"Media features"}
          </span>
          <span
            className={
              "rounded-full border border-[var(--line)] px-3 py-1.5 text-sm text-mist"
            }
          >
            {"Media stories / brand storytelling"}
          </span>
          <span
            className={
              "rounded-full border border-[var(--line)] px-3 py-1.5 text-sm text-mist"
            }
          >
            {"Founder & individual profiles"}
          </span>
          <span
            className={
              "rounded-full border border-[var(--line)] px-3 py-1.5 text-sm text-mist"
            }
          >
            {"Press releases"}
          </span>
          <span
            className={
              "rounded-full border border-[var(--line)] px-3 py-1.5 text-sm text-mist"
            }
          >
            {"Media relations"}
          </span>
          <span
            className={
              "rounded-full border border-[var(--line)] px-3 py-1.5 text-sm text-mist"
            }
          >
            {"Editorial placements"}
          </span>
          <span
            className={
              "rounded-full border border-[var(--line)] px-3 py-1.5 text-sm text-mist"
            }
          >
            {"Thought leadership positioning"}
          </span>
          <span
            className={
              "rounded-full border border-[var(--line)] px-3 py-1.5 text-sm text-mist"
            }
          >
            {"Crisis communication"}
          </span>
          <span
            className={
              "rounded-full border border-[var(--line)] px-3 py-1.5 text-sm text-mist"
            }
          >
            {"Brand reputation monitoring"}
          </span>
          <span
            className={
              "rounded-full border border-[var(--line)] px-3 py-1.5 text-sm text-mist"
            }
          >
            {"Spokesperson training"}
          </span>
        </div>
        <a
          data-testid={"pr-header-get-featured-btn"}
          className={
            "mt-10 inline-flex items-center gap-2 rounded-full bg-[var(--gold)] px-7 py-4 font-semibold text-[#07112a] transition-[background-color,transform] hover:-translate-y-0.5 hover:bg-[var(--gold-bright)]"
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
          data-testid={"pr-header-browse-pubs-btn"}
          className={
            "mt-10 inline-flex items-center gap-2 rounded-full border border-[var(--line)] px-7 py-4 font-medium text-[var(--cream)] transition-colors hover:border-[var(--gold)]"
          }
          href={"/publications"}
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
            className={"lucide lucide-file-text h-4 w-4 text-gold"}
            aria-hidden={"true"}
          >
            <path
              d={"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"}
            />
            <path d={"M14 2v4a2 2 0 0 0 2 2h4"} />
            <path d={"M10 9H8"} />
            <path d={"M16 13H8"} />
            <path d={"M16 17H8"} />
          </svg>
          {" Browse Publications & Pricing"}
        </a>
      </div>
    </section>
  );
}
