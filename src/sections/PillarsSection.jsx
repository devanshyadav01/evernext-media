export default function PillarsSection() {
  return (
    <section
      data-testid={"pillars-section"}
      className={"mx-auto max-w-7xl px-5 py-24 sm:px-8 md:py-32"}
    >
      <div className={"mb-14 grid gap-6 md:mb-20 lg:grid-cols-12"}>
        <div className={"lg:col-span-7"}>
          <p className={"eyebrow mb-5"} data-testid={"pillars-eyebrow"}>
            {"7 service pillars"}
          </p>
          <h2
            className={
              "f-serif text-3xl font-semibold leading-[1.02] tracking-tight text-[var(--cream)] sm:text-5xl lg:text-[3.4rem]"
            }
          >
            {"PR leads. "}
            <em className={"text-gold"}>{"Everything else"}</em>
            {" amplifies it."}
          </h2>
        </div>
        <div className={"lg:col-span-4 lg:col-start-9 lg:self-end"}>
          <p className={"text-base leading-relaxed text-mist md:text-lg"}>
            {
              "One partner for the full marketing mix, from media features to Google profiles, creators, billboards, stores and stages."
            }
          </p>
        </div>
      </div>
      <div className={"grid gap-5 sm:grid-cols-2 lg:grid-cols-4"}>
        <div className={"sm:col-span-2"}>
          <div
            className={"h-full"}
            style={{ transform: "perspective(1000px)" }}
          >
            <a
              data-testid={"pillar-card-public-relations"}
              className={
                "group card-glow relative flex h-full min-h-[260px] flex-col overflow-hidden rounded-md border p-7 backdrop-blur-md transition-[border-color] duration-500 hover:border-[var(--gold)] card-zoom border-[var(--gold)]/60 bg-[var(--navy-card)]/70"
              }
              href={"/services#public-relations"}
            >
              <img
                alt={""}
                loading={"lazy"}
                className={
                  "absolute inset-0 h-full w-full object-cover opacity-25 grayscale transition-opacity duration-700 group-hover:opacity-40"
                }
                src={"/img/press.jpg"}
              />
              <div className={"relative flex items-center justify-between"}>
                <span className={"f-mono text-xs text-gold"}>{"01"}</span>
                <span
                  className={
                    "f-mono rounded-full bg-[var(--gold)] px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-[#07112a]"
                  }
                >
                  {"Lead pillar"}
                </span>
              </div>
              <h3
                className={
                  "f-serif relative mt-auto pt-10 text-[var(--cream)] text-3xl sm:text-4xl"
                }
              >
                {"Public Relations"}
              </h3>
              <p className={"relative mt-3 text-sm leading-relaxed text-mist"}>
                {
                  "Media features, brand stories and founder profiles in leading publications."
                }
              </p>
              <span
                className={
                  "relative mt-5 inline-flex items-center gap-1 text-sm text-gold"
                }
              >
                {"Explore "}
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
                    "lucide lucide-arrow-up-right h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  }
                  aria-hidden={"true"}
                >
                  <path d={"M7 7h10v10"} />
                  <path d={"M7 17 17 7"} />
                </svg>
              </span>
            </a>
          </div>
        </div>
        <div className={""}>
          <div
            className={"h-full"}
            style={{ transform: "perspective(1000px)" }}
          >
            <a
              data-testid={"pillar-card-google-business-profile"}
              className={
                "group card-glow relative flex h-full min-h-[260px] flex-col overflow-hidden rounded-md border p-7 backdrop-blur-md transition-[border-color] duration-500 hover:border-[var(--gold)] border-[var(--line)] bg-white/[0.03]"
              }
              href={"/services#google-business-profile"}
            >
              <div className={"relative flex items-center justify-between"}>
                <span className={"f-mono text-xs text-gold"}>{"02"}</span>
              </div>
              <h3
                className={
                  "f-serif relative mt-auto pt-10 text-[var(--cream)] text-2xl"
                }
              >
                {"Google Business Profile Management"}
              </h3>
              <p className={"relative mt-3 text-sm leading-relaxed text-mist"}>
                {
                  "Our flagship: 500+ profiles managed and turned into revenue engines."
                }
              </p>
              <span
                className={
                  "relative mt-5 inline-flex items-center gap-1 text-sm text-gold"
                }
              >
                {"Explore "}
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
                    "lucide lucide-arrow-up-right h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  }
                  aria-hidden={"true"}
                >
                  <path d={"M7 7h10v10"} />
                  <path d={"M7 17 17 7"} />
                </svg>
              </span>
            </a>
          </div>
        </div>
        <div className={""}>
          <div
            className={"h-full"}
            style={{ transform: "perspective(1000px)" }}
          >
            <a
              data-testid={"pillar-card-digital-marketing"}
              className={
                "group card-glow relative flex h-full min-h-[260px] flex-col overflow-hidden rounded-md border p-7 backdrop-blur-md transition-[border-color] duration-500 hover:border-[var(--gold)] border-[var(--line)] bg-white/[0.03]"
              }
              href={"/services#digital-marketing"}
            >
              <div className={"relative flex items-center justify-between"}>
                <span className={"f-mono text-xs text-gold"}>{"03"}</span>
              </div>
              <h3
                className={
                  "f-serif relative mt-auto pt-10 text-[var(--cream)] text-2xl"
                }
              >
                {"Digital Marketing"}
              </h3>
              <p className={"relative mt-3 text-sm leading-relaxed text-mist"}>
                {
                  "Search, social, performance and platforms, run as one growth system."
                }
              </p>
              <span
                className={
                  "relative mt-5 inline-flex items-center gap-1 text-sm text-gold"
                }
              >
                {"Explore "}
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
                    "lucide lucide-arrow-up-right h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  }
                  aria-hidden={"true"}
                >
                  <path d={"M7 7h10v10"} />
                  <path d={"M7 17 17 7"} />
                </svg>
              </span>
            </a>
          </div>
        </div>
        <div className={""}>
          <div
            className={"h-full"}
            style={{ transform: "perspective(1000px)" }}
          >
            <a
              data-testid={"pillar-card-influencer-ugc"}
              className={
                "group card-glow relative flex h-full min-h-[260px] flex-col overflow-hidden rounded-md border p-7 backdrop-blur-md transition-[border-color] duration-500 hover:border-[var(--gold)] border-[var(--line)] bg-white/[0.03]"
              }
              href={"/services#influencer-ugc"}
            >
              <div className={"relative flex items-center justify-between"}>
                <span className={"f-mono text-xs text-gold"}>{"04"}</span>
              </div>
              <h3
                className={
                  "f-serif relative mt-auto pt-10 text-[var(--cream)] text-2xl"
                }
              >
                {"Influencer & UGC"}
              </h3>
              <p className={"relative mt-3 text-sm leading-relaxed text-mist"}>
                {
                  "Creators, celebrities and communities that make people talk about you."
                }
              </p>
              <span
                className={
                  "relative mt-5 inline-flex items-center gap-1 text-sm text-gold"
                }
              >
                {"Explore "}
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
                    "lucide lucide-arrow-up-right h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  }
                  aria-hidden={"true"}
                >
                  <path d={"M7 7h10v10"} />
                  <path d={"M7 17 17 7"} />
                </svg>
              </span>
            </a>
          </div>
        </div>
        <div className={""}>
          <div
            className={"h-full"}
            style={{ transform: "perspective(1000px)" }}
          >
            <a
              data-testid={"pillar-card-atl-btl"}
              className={
                "group card-glow relative flex h-full min-h-[260px] flex-col overflow-hidden rounded-md border p-7 backdrop-blur-md transition-[border-color] duration-500 hover:border-[var(--gold)] border-[var(--line)] bg-white/[0.03]"
              }
              href={"/services#atl-btl"}
            >
              <div className={"relative flex items-center justify-between"}>
                <span className={"f-mono text-xs text-gold"}>{"05"}</span>
              </div>
              <h3
                className={
                  "f-serif relative mt-auto pt-10 text-[var(--cream)] text-2xl"
                }
              >
                {"Traditional — ATL & BTL"}
              </h3>
              <p className={"relative mt-3 text-sm leading-relaxed text-mist"}>
                {
                  "Screens, airwaves, streets and stages: mass reach done with taste."
                }
              </p>
              <span
                className={
                  "relative mt-5 inline-flex items-center gap-1 text-sm text-gold"
                }
              >
                {"Explore "}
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
                    "lucide lucide-arrow-up-right h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  }
                  aria-hidden={"true"}
                >
                  <path d={"M7 7h10v10"} />
                  <path d={"M7 17 17 7"} />
                </svg>
              </span>
            </a>
          </div>
        </div>
        <div className={""}>
          <div
            className={"h-full"}
            style={{ transform: "perspective(1000px)" }}
          >
            <a
              data-testid={"pillar-card-retail-marketing"}
              className={
                "group card-glow relative flex h-full min-h-[260px] flex-col overflow-hidden rounded-md border p-7 backdrop-blur-md transition-[border-color] duration-500 hover:border-[var(--gold)] border-[var(--line)] bg-white/[0.03]"
              }
              href={"/services#retail-marketing"}
            >
              <div className={"relative flex items-center justify-between"}>
                <span className={"f-mono text-xs text-gold"}>{"06"}</span>
              </div>
              <h3
                className={
                  "f-serif relative mt-auto pt-10 text-[var(--cream)] text-2xl"
                }
              >
                {"Retail Marketing"}
              </h3>
              <p className={"relative mt-3 text-sm leading-relaxed text-mist"}>
                {
                  "Stores that sell the brand story from the shelf to the checkout."
                }
              </p>
              <span
                className={
                  "relative mt-5 inline-flex items-center gap-1 text-sm text-gold"
                }
              >
                {"Explore "}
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
                    "lucide lucide-arrow-up-right h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  }
                  aria-hidden={"true"}
                >
                  <path d={"M7 7h10v10"} />
                  <path d={"M7 17 17 7"} />
                </svg>
              </span>
            </a>
          </div>
        </div>
        <div className={""}>
          <div
            className={"h-full"}
            style={{ transform: "perspective(1000px)" }}
          >
            <a
              data-testid={"pillar-card-event-management"}
              className={
                "group card-glow relative flex h-full min-h-[260px] flex-col overflow-hidden rounded-md border p-7 backdrop-blur-md transition-[border-color] duration-500 hover:border-[var(--gold)] border-[var(--line)] bg-white/[0.03]"
              }
              href={"/services#event-management"}
            >
              <div className={"relative flex items-center justify-between"}>
                <span className={"f-mono text-xs text-gold"}>{"07"}</span>
              </div>
              <h3
                className={
                  "f-serif relative mt-auto pt-10 text-[var(--cream)] text-2xl"
                }
              >
                {"Event Management"}
              </h3>
              <p className={"relative mt-3 text-sm leading-relaxed text-mist"}>
                {"From AGMs to destination weddings, moments people remember."}
              </p>
              <span
                className={
                  "relative mt-5 inline-flex items-center gap-1 text-sm text-gold"
                }
              >
                {"Explore "}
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
                    "lucide lucide-arrow-up-right h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  }
                  aria-hidden={"true"}
                >
                  <path d={"M7 7h10v10"} />
                  <path d={"M7 17 17 7"} />
                </svg>
              </span>
            </a>
          </div>
        </div>
      </div>
      <div className={"mt-5 grid gap-5 sm:grid-cols-2"}>
        <a
          data-testid={"addon-print-production"}
          className={
            "group flex items-center justify-between rounded-md border border-dashed border-[var(--line)] p-6 transition-colors hover:border-[var(--gold)]"
          }
          href={"/services#add-ons"}
        >
          <span>
            <span
              className={
                "f-mono block text-[11px] uppercase tracking-[0.2em] text-gold"
              }
            >
              {"Add-on"}
            </span>
            <span className={"f-serif mt-1 block text-xl text-[var(--cream)]"}>
              {"Print & Production"}
            </span>
          </span>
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
              "lucide lucide-plus h-5 w-5 text-gold transition-transform duration-500 group-hover:rotate-90"
            }
            aria-hidden={"true"}
          >
            <path d={"M5 12h14"} />
            <path d={"M12 5v14"} />
          </svg>
        </a>
        <a
          data-testid={"addon-corporate-gifting"}
          className={
            "group flex items-center justify-between rounded-md border border-dashed border-[var(--line)] p-6 transition-colors hover:border-[var(--gold)]"
          }
          href={"/services#add-ons"}
        >
          <span>
            <span
              className={
                "f-mono block text-[11px] uppercase tracking-[0.2em] text-gold"
              }
            >
              {"Add-on"}
            </span>
            <span className={"f-serif mt-1 block text-xl text-[var(--cream)]"}>
              {"Corporate Gifting"}
            </span>
          </span>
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
              "lucide lucide-plus h-5 w-5 text-gold transition-transform duration-500 group-hover:rotate-90"
            }
            aria-hidden={"true"}
          >
            <path d={"M5 12h14"} />
            <path d={"M12 5v14"} />
          </svg>
        </a>
      </div>
    </section>
  );
}
