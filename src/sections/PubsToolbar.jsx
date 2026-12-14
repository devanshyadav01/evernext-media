import { useState } from "react";

export default function PubsToolbar({ onPlan }) {
  const [active, setActive] = useState([]);
  const [price, setPrice] = useState(300000);
  const toggle = (id) =>
    setActive((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
  const filterClass = (id) =>
    `whitespace-nowrap rounded-full border px-3.5 py-1.5 text-sm transition-colors ${active.includes(id) ? "border-[var(--gold)] bg-[var(--gold)] text-[#07112a]" : "border-[var(--line)] text-mist hover:border-[var(--gold)] hover:text-[var(--cream)]"}`;

  return (
    <div
      className={
        "sticky top-[64px] z-30 border-y border-[var(--line)] bg-[#07112a]/90 py-3 backdrop-blur-xl"
      }
      data-testid={"pubs-toolbar"}
    >
      <div className={"mx-auto max-w-7xl space-y-3 px-5 sm:px-8"}>
        <div className={"flex flex-wrap items-center gap-3"}>
          <label
            className={
              "flex flex-1 items-center gap-2 rounded-full border border-[var(--line)] px-4 py-2 min-w-[200px]"
            }
          >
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
              className={"lucide lucide-search h-4 w-4 text-mist"}
              aria-hidden={"true"}
            >
              <path d={"m21 21-4.34-4.34"} />
              <circle cx={"11"} cy={"11"} r={"8"} />
            </svg>
            <input
              data-testid={"pubs-search"}
              placeholder={"Search publications…"}
              className={
                "w-full bg-transparent text-sm text-[var(--cream)] outline-none placeholder:text-[#8d9ab3]"
              }
              defaultValue={""}
            />
          </label>
          <select
            data-testid={"pubs-sort"}
            className={
              "rounded-sm border border-[var(--line)] bg-[#07112a] px-3 py-2 text-sm text-[var(--cream)] outline-none"
            }
          >
            <option value={"featured"}>{"Sort: Recommended"}</option>
            <option value={"lo"}>{"Price: low → high"}</option>
            <option value={"hi"}>{"Price: high → low"}</option>
            <option value={"az"}>{"A – Z"}</option>
          </select>
          <select
            data-testid={"pubs-backlinks"}
            className={
              "rounded-sm border border-[var(--line)] bg-[#07112a] px-3 py-2 text-sm text-[var(--cream)] outline-none"
            }
          >
            <option value={""}>{"Backlinks: any"}</option>
            <option value={"0"}>{"0"}</option>
            <option value={"1"}>{"1"}</option>
            <option value={"2"}>{"2"}</option>
            <option value={"3"}>{"3+"}</option>
          </select>
          <select
            data-testid={"pubs-sponsored"}
            className={
              "rounded-sm border border-[var(--line)] bg-[#07112a] px-3 py-2 text-sm text-[var(--cream)] outline-none"
            }
          >
            <option value={""}>{"Sponsored: any"}</option>
            <option value={"Yes"}>{"Yes"}</option>
            <option value={"No"}>{"No"}</option>
          </select>
          <button
            type="button"
            onClick={onPlan}
            data-testid={"plan-open-btn"}
            className={
              "relative inline-flex items-center gap-2 rounded-full bg-[var(--gold)] px-5 py-2.5 text-sm font-semibold text-[#07112a] lg:hidden"
            }
          >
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
              className={"lucide lucide-shopping-cart h-4 w-4"}
              aria-hidden={"true"}
            >
              <circle cx={"8"} cy={"21"} r={"1"} />
              <circle cx={"19"} cy={"21"} r={"1"} />
              <path
                d={
                  "M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"
                }
              />
            </svg>
            {" Plan (0)"}
          </button>
        </div>
        <div
          className={"flex flex-wrap items-center gap-2"}
          data-testid={"pubs-tier-filter"}
        >
          <button
            type="button"
            aria-pressed={active.includes("pubs-tier-premium-national")}
            onClick={() => toggle("pubs-tier-premium-national")}
            data-testid="pubs-tier-premium-national"
            className={filterClass("pubs-tier-premium-national")}
          >
            {"Premium National"}
          </button>
          <button
            type="button"
            aria-pressed={active.includes("pubs-tier-national")}
            onClick={() => toggle("pubs-tier-national")}
            data-testid="pubs-tier-national"
            className={filterClass("pubs-tier-national")}
          >
            {"National"}
          </button>
          <button
            type="button"
            aria-pressed={active.includes("pubs-tier-popular-digital")}
            onClick={() => toggle("pubs-tier-popular-digital")}
            data-testid="pubs-tier-popular-digital"
            className={filterClass("pubs-tier-popular-digital")}
          >
            {"Popular Digital"}
          </button>
          <button
            type="button"
            aria-pressed={active.includes("pubs-tier-starter-budget")}
            onClick={() => toggle("pubs-tier-starter-budget")}
            data-testid="pubs-tier-starter-budget"
            className={filterClass("pubs-tier-starter-budget")}
          >
            {"Starter / Budget"}
          </button>
          <button
            type="button"
            aria-pressed={active.includes("pubs-tier-on-request")}
            onClick={() => toggle("pubs-tier-on-request")}
            data-testid="pubs-tier-on-request"
            className={filterClass("pubs-tier-on-request")}
          >
            {"On request"}
          </button>
          <span className={"mx-2 hidden h-5 w-px bg-[var(--line)] sm:block"} />
          <button
            type="button"
            aria-pressed={active.includes("pubs-lang-english")}
            onClick={() => toggle("pubs-lang-english")}
            data-testid="pubs-lang-english"
            className={filterClass("pubs-lang-english")}
          >
            {"English"}
          </button>
          <button
            type="button"
            aria-pressed={active.includes("pubs-lang-regional-hindi")}
            onClick={() => toggle("pubs-lang-regional-hindi")}
            data-testid="pubs-lang-regional-hindi"
            className={filterClass("pubs-lang-regional-hindi")}
          >
            {"Regional / Hindi"}
          </button>
        </div>
        <div
          className={"flex flex-wrap items-center gap-4 text-sm text-mist"}
          data-testid={"pubs-price-filter"}
        >
          <label className={"flex items-center gap-3"}>
            {"Up to "}
            <input
              min={"1000"}
              max={"300000"}
              step={"1000"}
              data-testid={"pubs-max-price"}
              className={"w-40 accent-[#C9A24A]"}
              type={"range"}
              value={price}
              onChange={(event) => setPrice(Number(event.target.value))}
            />{" "}
            <span
              className={"f-mono text-xs text-gold"}
            >{`₹${price.toLocaleString("en-IN")}`}</span>
          </label>
          <label className={"flex cursor-pointer items-center gap-2"}>
            <input
              data-testid={"pubs-incl-onrequest"}
              className={"accent-[#C9A24A]"}
              type={"checkbox"}
              defaultChecked
            />
            {' Include "Price on request"'}
          </label>
          <span className={"f-mono ml-auto text-xs"} data-testid={"pubs-count"}>
            {"0 publications"}
          </span>
        </div>
      </div>
    </div>
  );
}
