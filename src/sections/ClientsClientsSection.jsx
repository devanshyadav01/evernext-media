export default function ClientsClientsSection() {
  return (
    <section
      id={"clients"}
      data-testid={"clients-section"}
      className={"py-24 md:py-32"}
    >
      <div className={"mx-auto max-w-7xl px-5 sm:px-8"}>
        <div className={"mb-14 grid gap-6 md:mb-20 lg:grid-cols-12"}>
          <div className={"lg:col-span-7"}>
            <p className={"eyebrow mb-5"} data-testid={"clients-eyebrow"}>
              {"Our clients"}
            </p>
            <h2
              className={
                "f-serif text-3xl font-semibold leading-[1.02] tracking-tight text-[var(--cream)] sm:text-5xl lg:text-[3.4rem]"
              }
            >
              {"Brands that trust us with their "}
              <em className={"text-gold"}>{"story."}</em>
            </h2>
          </div>
          <div className={"lg:col-span-4 lg:col-start-9 lg:self-end"}>
            <p className={"text-base leading-relaxed text-mist md:text-lg"}>
              {
                "Restaurants, jewellers, salons, developers, clinics and founders across our markets. Filter by industry."
              }
            </p>
          </div>
        </div>
        <div
          className={
            "-mx-5 mb-10 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0"
          }
          data-testid={"clients-filter"}
        >
          <button
            data-testid={"clients-filter-all"}
            className={
              "whitespace-nowrap rounded-full border px-4 py-2 text-sm transition-[background-color,color,border-color] duration-300 border-[var(--gold)] bg-[var(--gold)] text-[#07112a]"
            }
          >
            {"All"}
          </button>
        </div>
      </div>
      <div
        className={
          "mx-auto mt-16 grid max-w-7xl grid-cols-1 justify-items-center gap-4 px-5 min-[480px]:grid-cols-2 sm:px-8 md:grid-cols-3 lg:grid-cols-4"
        }
        data-testid={"clients-grid"}
      />
    </section>
  );
}
