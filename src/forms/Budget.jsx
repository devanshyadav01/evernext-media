export default function Budget({ presets, value, onSelect, onSkip }) {
  return (
    <div className="[grid-area:1/1]">
      <h1
        className="f-serif mb-10 text-4xl text-[var(--cream)] sm:text-5xl"
        data-testid="gf-step-title"
      >
        What's your budget?
      </h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {presets.map((label, index) => (
          <button
            key={label}
            type="button"
            data-testid={`gf-budget-${index}`}
            aria-pressed={value === index}
            onClick={() => onSelect(index)}
            className={`flex items-center justify-between rounded-md border p-6 text-left transition-[border-color,background-color,transform] duration-300 hover:-translate-y-0.5 ${value === index ? "border-[var(--gold)] bg-[#10244a]" : "border-[var(--line)] bg-white/[0.03] hover:border-[var(--gold)]/60"}`}
          >
            <span className="f-serif text-xl text-[var(--cream)] sm:text-2xl">
              {label}
            </span>
          </button>
        ))}
      </div>
      <button
        type="button"
        onClick={onSkip}
        data-testid="gf-budget-skip"
        className="mt-8 text-sm text-gold underline underline-offset-4 hover:text-[var(--cream)]"
      >
        Skip — recommend publications straight from my website link
      </button>
    </div>
  );
}
