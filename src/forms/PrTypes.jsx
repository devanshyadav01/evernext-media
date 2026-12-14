export default function PrTypes({ types, selected, onToggle }) {
  return (
    <div className="[grid-area:1/1]">
      <h1
        className="f-serif mb-10 text-4xl text-[var(--cream)] sm:text-5xl"
        data-testid="gf-step-title"
      >
        What kind of PR?
      </h1>
      <p className="-mt-6 mb-8 text-mist">Select all that apply.</p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {types.map((type, index) => {
          const active = selected.includes(index);
          return (
            <button
              key={type}
              type="button"
              aria-pressed={active}
              data-testid={`gf-type-${index}`}
              onClick={() => onToggle(index)}
              className={`flex items-center gap-4 rounded-md border p-6 text-left transition-[border-color,background-color] duration-300 ${active ? "border-[var(--gold)] bg-[#10244a]" : "border-[var(--line)] bg-white/[0.03] hover:border-[var(--gold)]/60"}`}
            >
              <span
                aria-hidden="true"
                className={`grid h-6 w-6 shrink-0 place-items-center rounded-sm border ${active ? "border-[var(--gold)] bg-[var(--gold)] text-[#07112a]" : "border-[var(--line)]"}`}
              >
                {active && "✓"}
              </span>
              <span className="text-lg text-[var(--cream)]">{type}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
