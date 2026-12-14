export default function ClientsPageHeader() {
  return (
    <section
      data-testid={"clients-page-header"}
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
          {"Clients"}
        </p>
        <h1
          className={
            "f-serif max-w-5xl text-[2.6rem] font-medium leading-[1.03] tracking-tight text-[var(--cream)] sm:text-6xl lg:text-7xl"
          }
        >
          <span className={"block overflow-hidden pb-[0.08em]"}>
            <span className={"block"}>{"The company"}</span>
          </span>
          <span className={"block overflow-hidden pb-[0.08em]"}>
            <span className={"block"}>
              {"we "}
              <em className={"text-gold"}>{"keep."}</em>
            </span>
          </span>
        </h1>
        <p
          className={
            "mt-8 max-w-2xl text-base leading-relaxed text-mist sm:text-lg"
          }
        >
          {
            "We partner with brands across 11+ industry verticals, from neighbourhood favourites to multi-city names."
          }
        </p>
      </div>
    </section>
  );
}
