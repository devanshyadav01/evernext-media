export default function PersonName({ fields }) {
  return (
    <div className={"[grid-area:1/1]"}>
      <h1
        className={"f-serif mb-10 text-4xl text-[var(--cream)] sm:text-5xl"}
        data-testid={"gf-step-title"}
      >
        {"Tell us the name"}
      </h1>
      <div className={"space-y-10"}>
        <label className={"block"}>
          <span
            className={
              "f-mono text-[11px] uppercase tracking-[0.2em] text-gold"
            }
          >
            {"Your full name"}
          </span>
          <input
            data-testid={"gf-full-name-input"}
            className={
              "w-full border-0 border-b border-[var(--line)] bg-transparent px-0 py-4 text-2xl text-[var(--cream)] placeholder:text-[#8d9ab3] outline-none transition-colors focus:border-[var(--gold)] sm:text-3xl f-serif"
            }
            placeholder={"First and last name"}
            defaultValue={fields["full-name"] || ""}
          />
        </label>
        <label className={"block"}>
          <span
            className={
              "f-mono text-[11px] uppercase tracking-[0.2em] text-gold"
            }
          >
            {"Company name (optional)"}
          </span>
          <input
            data-testid={"gf-company-name-input"}
            className={
              "w-full border-0 border-b border-[var(--line)] bg-transparent px-0 py-4 text-2xl text-[var(--cream)] placeholder:text-[#8d9ab3] outline-none transition-colors focus:border-[var(--gold)] sm:text-3xl f-serif"
            }
            placeholder={"Where you work or what you founded"}
            defaultValue={fields["company-name"] || ""}
          />
        </label>
      </div>
    </div>
  );
}
