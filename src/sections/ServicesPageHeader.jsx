export default function ServicesPageHeader() {
  return (
    <section
      data-testid={"services-page-header"}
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
          {"Services · 7 pillars"}
        </p>
        <h1
          className={
            "f-serif max-w-5xl text-[2.6rem] font-medium leading-[1.03] tracking-tight text-[var(--cream)] sm:text-6xl lg:text-7xl"
          }
        >
          <span className={"block overflow-hidden pb-[0.08em]"}>
            <span className={"block"}>{"Seven pillars."}</span>
          </span>
          <span className={"block overflow-hidden pb-[0.08em]"}>
            <span className={"block"}>
              {"One "}
              <em className={"text-gold"}>{"partner."}</em>
            </span>
          </span>
        </h1>
        <p
          className={
            "mt-8 max-w-2xl text-base leading-relaxed text-mist sm:text-lg"
          }
        >
          {
            "Public relations leads, and every other pillar amplifies it: Google Business Profile, digital, influencers, ATL & BTL, retail and events."
          }
        </p>
        <div
          className={"mt-10 flex flex-wrap gap-2"}
          data-testid={"pillar-index"}
        >
          <a
            href={"#public-relations"}
            data-testid={"pillar-index-public-relations"}
            className={
              "rounded-full border border-[var(--line)] px-4 py-2 text-sm text-mist transition-colors hover:border-[var(--gold)] hover:text-[var(--cream)]"
            }
          >
            <span className={"f-mono mr-2 text-xs text-gold"}>{"01"}</span>
            {"Public Relations"}
          </a>
          <a
            href={"#google-business-profile"}
            data-testid={"pillar-index-google-business-profile"}
            className={
              "rounded-full border border-[var(--line)] px-4 py-2 text-sm text-mist transition-colors hover:border-[var(--gold)] hover:text-[var(--cream)]"
            }
          >
            <span className={"f-mono mr-2 text-xs text-gold"}>{"02"}</span>
            {"Google Business Profile Management"}
          </a>
          <a
            href={"#digital-marketing"}
            data-testid={"pillar-index-digital-marketing"}
            className={
              "rounded-full border border-[var(--line)] px-4 py-2 text-sm text-mist transition-colors hover:border-[var(--gold)] hover:text-[var(--cream)]"
            }
          >
            <span className={"f-mono mr-2 text-xs text-gold"}>{"03"}</span>
            {"Digital Marketing"}
          </a>
          <a
            href={"#influencer-ugc"}
            data-testid={"pillar-index-influencer-ugc"}
            className={
              "rounded-full border border-[var(--line)] px-4 py-2 text-sm text-mist transition-colors hover:border-[var(--gold)] hover:text-[var(--cream)]"
            }
          >
            <span className={"f-mono mr-2 text-xs text-gold"}>{"04"}</span>
            {"Influencer & UGC"}
          </a>
          <a
            href={"#atl-btl"}
            data-testid={"pillar-index-atl-btl"}
            className={
              "rounded-full border border-[var(--line)] px-4 py-2 text-sm text-mist transition-colors hover:border-[var(--gold)] hover:text-[var(--cream)]"
            }
          >
            <span className={"f-mono mr-2 text-xs text-gold"}>{"05"}</span>
            {"Traditional — ATL & BTL"}
          </a>
          <a
            href={"#retail-marketing"}
            data-testid={"pillar-index-retail-marketing"}
            className={
              "rounded-full border border-[var(--line)] px-4 py-2 text-sm text-mist transition-colors hover:border-[var(--gold)] hover:text-[var(--cream)]"
            }
          >
            <span className={"f-mono mr-2 text-xs text-gold"}>{"06"}</span>
            {"Retail Marketing"}
          </a>
          <a
            href={"#event-management"}
            data-testid={"pillar-index-event-management"}
            className={
              "rounded-full border border-[var(--line)] px-4 py-2 text-sm text-mist transition-colors hover:border-[var(--gold)] hover:text-[var(--cream)]"
            }
          >
            <span className={"f-mono mr-2 text-xs text-gold"}>{"07"}</span>
            {"Event Management"}
          </a>
        </div>
      </div>
    </section>
  );
}
