export default function AudienceSection() {
  return (
    <section
      data-testid={"audience-section"}
      className={
        "border-y border-[var(--line)] bg-[#f6f1e4] py-24 text-[#0b1b3a] md:py-32"
      }
    >
      <div className={"mx-auto max-w-7xl px-5 sm:px-8"}>
        <div className={""}>
          <p
            className={
              "f-mono mb-5 text-xs uppercase tracking-[0.28em] text-[#7a5c18]"
            }
          >
            {"Who we work with"}
          </p>
          <h2
            className={
              "f-serif max-w-3xl text-3xl leading-tight sm:text-4xl lg:text-5xl"
            }
          >
            {"If you have a story worth telling, we have a place for it."}
          </h2>
        </div>
        <ul
          className={"mt-14 grid border-t border-[#0b1b3a]/15 sm:grid-cols-2"}
        >
          <li
            className={
              "group flex items-baseline gap-5 border-b border-[#0b1b3a]/15 py-6 sm:odd:pr-8 sm:even:border-l sm:even:pl-8"
            }
          >
            <span className={"f-mono text-xs text-[#8a6a22]"}>{"01"}</span>
            <span
              className={
                "f-serif text-2xl transition-[transform,color] duration-500 group-hover:translate-x-2 group-hover:italic group-hover:text-[#8a6a22] sm:text-3xl"
              }
              data-testid={"audience-0"}
            >
              {"Founders"}
            </span>
          </li>
          <li
            className={
              "group flex items-baseline gap-5 border-b border-[#0b1b3a]/15 py-6 sm:odd:pr-8 sm:even:border-l sm:even:pl-8"
            }
          >
            <span className={"f-mono text-xs text-[#8a6a22]"}>{"02"}</span>
            <span
              className={
                "f-serif text-2xl transition-[transform,color] duration-500 group-hover:translate-x-2 group-hover:italic group-hover:text-[#8a6a22] sm:text-3xl"
              }
              data-testid={"audience-1"}
            >
              {"Startups"}
            </span>
          </li>
          <li
            className={
              "group flex items-baseline gap-5 border-b border-[#0b1b3a]/15 py-6 sm:odd:pr-8 sm:even:border-l sm:even:pl-8"
            }
          >
            <span className={"f-mono text-xs text-[#8a6a22]"}>{"03"}</span>
            <span
              className={
                "f-serif text-2xl transition-[transform,color] duration-500 group-hover:translate-x-2 group-hover:italic group-hover:text-[#8a6a22] sm:text-3xl"
              }
              data-testid={"audience-2"}
            >
              {"Restaurants & Cafes"}
            </span>
          </li>
          <li
            className={
              "group flex items-baseline gap-5 border-b border-[#0b1b3a]/15 py-6 sm:odd:pr-8 sm:even:border-l sm:even:pl-8"
            }
          >
            <span className={"f-mono text-xs text-[#8a6a22]"}>{"04"}</span>
            <span
              className={
                "f-serif text-2xl transition-[transform,color] duration-500 group-hover:translate-x-2 group-hover:italic group-hover:text-[#8a6a22] sm:text-3xl"
              }
              data-testid={"audience-3"}
            >
              {"Jewellers"}
            </span>
          </li>
          <li
            className={
              "group flex items-baseline gap-5 border-b border-[#0b1b3a]/15 py-6 sm:odd:pr-8 sm:even:border-l sm:even:pl-8"
            }
          >
            <span className={"f-mono text-xs text-[#8a6a22]"}>{"05"}</span>
            <span
              className={
                "f-serif text-2xl transition-[transform,color] duration-500 group-hover:translate-x-2 group-hover:italic group-hover:text-[#8a6a22] sm:text-3xl"
              }
              data-testid={"audience-4"}
            >
              {"Salons"}
            </span>
          </li>
          <li
            className={
              "group flex items-baseline gap-5 border-b border-[#0b1b3a]/15 py-6 sm:odd:pr-8 sm:even:border-l sm:even:pl-8"
            }
          >
            <span className={"f-mono text-xs text-[#8a6a22]"}>{"06"}</span>
            <span
              className={
                "f-serif text-2xl transition-[transform,color] duration-500 group-hover:translate-x-2 group-hover:italic group-hover:text-[#8a6a22] sm:text-3xl"
              }
              data-testid={"audience-5"}
            >
              {"Real Estate"}
            </span>
          </li>
          <li
            className={
              "group flex items-baseline gap-5 border-b border-[#0b1b3a]/15 py-6 sm:odd:pr-8 sm:even:border-l sm:even:pl-8"
            }
          >
            <span className={"f-mono text-xs text-[#8a6a22]"}>{"07"}</span>
            <span
              className={
                "f-serif text-2xl transition-[transform,color] duration-500 group-hover:translate-x-2 group-hover:italic group-hover:text-[#8a6a22] sm:text-3xl"
              }
              data-testid={"audience-6"}
            >
              {"Doctors & Clinics"}
            </span>
          </li>
          <li
            className={
              "group flex items-baseline gap-5 border-b border-[#0b1b3a]/15 py-6 sm:odd:pr-8 sm:even:border-l sm:even:pl-8"
            }
          >
            <span className={"f-mono text-xs text-[#8a6a22]"}>{"08"}</span>
            <span
              className={
                "f-serif text-2xl transition-[transform,color] duration-500 group-hover:translate-x-2 group-hover:italic group-hover:text-[#8a6a22] sm:text-3xl"
              }
              data-testid={"audience-7"}
            >
              {"Professionals & Personal Brands"}
            </span>
          </li>
        </ul>
      </div>
    </section>
  );
}
