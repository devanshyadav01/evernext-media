export default function PublicationsPageHeader() {
  return (
    <section
      data-testid={"publications-page-header"}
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
          {"Media rate card · Publications & Pricing"}
        </p>
        <h1
          className={
            "f-serif max-w-5xl text-[2.6rem] font-medium leading-[1.03] tracking-tight text-[var(--cream)] sm:text-6xl lg:text-7xl"
          }
        >
          <span className={"block overflow-hidden pb-[0.08em]"}>
            <span className={"block"}>{"Choose your"}</span>
          </span>
          <span className={"block overflow-hidden pb-[0.08em]"}>
            <span className={"block"}>{"publications."}</span>
          </span>
        </h1>
        <p
          className={
            "mt-8 max-w-2xl text-base leading-relaxed text-mist sm:text-lg"
          }
        >
          {
            "Our final client selling prices across 380+ publications and portals — transparent, with nothing hidden. Pick publications to build your media plan, or get a free AI-assisted recommendation."
          }
        </p>
        <div className={"mt-8 flex flex-wrap gap-4"}>
          <a
            data-testid={"pubs-get-featured-btn"}
            className={
              "btn-shine rounded-full bg-[var(--gold)] px-6 py-3 font-semibold text-[#07112a] hover:bg-[var(--gold-bright)]"
            }
            href={"/get-featured"}
          >
            {"Get a recommended plan"}
          </a>
        </div>
      </div>
    </section>
  );
}
