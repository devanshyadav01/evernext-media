export default function StatsSection() {
  return (
    <section
      data-testid={"stats-section"}
      className={"mx-auto max-w-7xl px-5 py-20 sm:px-8"}
    >
      <div
        className={
          "grid grid-cols-2 gap-px overflow-hidden rounded-md border border-[var(--line)] bg-[var(--line)] lg:grid-cols-4"
        }
      >
        <div className={"bg-[#07112a] p-6 sm:p-10"} data-testid={"stat-0"}>
          <p className={"f-serif text-5xl text-gold sm:text-7xl"}>
            <span>{"500+"}</span>
          </p>
          <p
            className={
              "f-mono mt-4 text-[11px] uppercase tracking-[0.2em] text-mist sm:text-xs"
            }
          >
            {"Profiles Managed"}
          </p>
        </div>
        <div className={"bg-[#07112a] p-6 sm:p-10"} data-testid={"stat-1"}>
          <p className={"f-serif text-5xl text-gold sm:text-7xl"}>
            <span>{"4"}</span>
          </p>
          <p
            className={
              "f-mono mt-4 text-[11px] uppercase tracking-[0.2em] text-mist sm:text-xs"
            }
          >
            {"Countries"}
          </p>
        </div>
        <div className={"bg-[#07112a] p-6 sm:p-10"} data-testid={"stat-2"}>
          <p className={"f-serif text-5xl text-gold sm:text-7xl"}>
            <span>{"7"}</span>
          </p>
          <p
            className={
              "f-mono mt-4 text-[11px] uppercase tracking-[0.2em] text-mist sm:text-xs"
            }
          >
            {"Service Pillars"}
          </p>
        </div>
        <div className={"bg-[#07112a] p-6 sm:p-10"} data-testid={"stat-3"}>
          <p className={"f-serif text-5xl text-gold sm:text-7xl"}>
            <span>{"1"}</span>
          </p>
          <p
            className={
              "f-mono mt-4 text-[11px] uppercase tracking-[0.2em] text-mist sm:text-xs"
            }
          >
            {"Partner, Infinite Possibilities"}
          </p>
        </div>
      </div>
    </section>
  );
}
