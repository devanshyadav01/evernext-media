import { useEffect, useRef, useState } from "react";
import BrandName from "../forms/BrandName.jsx";
import PersonName from "../forms/PersonName.jsx";
import Budget from "../forms/Budget.jsx";
import PrTypes from "../forms/PrTypes.jsx";
import ReachYou from "../forms/ReachYou.jsx";
import { useLeadSender } from "../forms/submitLead.js";

const presets = [
  "Under ₹25,000",
  "₹25,000–₹50,000",
  "₹50,000–₹1,00,000",
  "₹1,00,000–₹2,50,000",
  "₹2,50,000+",
];
const types = [
  "Media Feature",
  "Media Story",
  "Founder/Individual Profile",
  "Press Release",
  "Award/Top-10 Feature",
  "Thought Leadership",
];

function Recommendations() {
  return (
    <div className="[grid-area:1/1]">
      <h1
        className="f-serif mb-10 text-4xl text-[var(--cream)] sm:text-5xl"
        data-testid="gf-step-title"
      >
        Recommended publications
      </h1>
      <div className="rounded-md border border-[var(--line)] bg-white/[0.03] px-6 py-8 text-mist sm:p-10">
        <p>
          We couldn't prepare recommendations right now. You can still continue
          — or pick publications yourself.
        </p>
        <a
          href="/publications"
          className="mt-5 inline-block text-sm text-gold underline underline-offset-4"
        >
          Browse all publications
        </a>
      </div>
    </div>
  );
}

export default function GetFeaturedPage() {
  const initialQuery = new URLSearchParams(location.search).get("q")?.trim();
  const [step, setStep] = useState(initialQuery ? 4 : 1);
  const [kind, setKind] = useState(initialQuery ? "brand" : "");
  const [fields, setFields] = useState({
    "brand-name": initialQuery || "",
    "country-code": "+91",
  });
  const [budget, setBudget] = useState(null);
  const [selected, setSelected] = useState([]);
  const [usedRecommendations, setUsedRecommendations] = useState(
    Boolean(initialQuery),
  );
  const [status, setStatus] = useState("");
  const [pending, setPending] = useState(false);
  const [complete, setComplete] = useState(false);
  const sendLead = useLeadSender();
  const panel = useRef(null);
  const previousStep = useRef(step);
  const submissionActive = useRef(false);
  const name = fields[kind === "individual" ? "full-name" : "brand-name"];
  const validContact =
    (fields.phone || "").replace(/\D/g, "").length >= 7 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email?.trim() || "");
  const canContinue = [
    false,
    Boolean(kind),
    Boolean(name?.trim()),
    budget !== null,
    true,
    selected.length > 0,
    validContact,
  ][step];

  useEffect(() => {
    if (previousStep.current === step && !complete) return;
    previousStep.current = step;
    const section = panel.current;
    const top = section.getBoundingClientRect().top;
    if (top < 92 || top > window.innerHeight * 0.65) {
      section.scrollIntoView({ block: "start" });
    }
    if (complete) section.querySelector("h1")?.focus({ preventScroll: true });
  }, [step, complete]);

  function change(event) {
    const id = event.target.dataset.testid;
    const key =
      id === "gf-country-code"
        ? "country-code"
        : id?.match(/^gf-(.+)-input$/)?.[1];
    if (key)
      setFields((current) => ({ ...current, [key]: event.target.value }));
  }

  function chooseKind(value) {
    setKind(value);
    setStep(2);
  }

  function back() {
    setStatus("");
    setStep(step === 5 && !usedRecommendations ? 3 : step - 1);
  }

  async function next(event) {
    event.preventDefault();
    if (!canContinue || submissionActive.current || complete) return;
    if (step === 3) {
      setUsedRecommendations(false);
      setStep(5);
      return;
    }
    if (step < 6) {
      setStep(step + 1);
      return;
    }
    submissionActive.current = true;
    setPending(true);
    setStatus("");
    const result = await sendLead({
      kind,
      name,
      brand: kind === "individual" ? fields["company-name"] : name,
      phone: `${fields["country-code"]} ${fields.phone}`,
      email: fields.email,
      service: selected.map((index) => types[index]).join(", "),
      budget: presets[budget],
      message: fields.message,
      website: fields.website,
      linkedin: fields.linkedin,
      instagram: fields.instagram,
      facebook: fields.facebook,
    });
    submissionActive.current = false;
    setPending(false);
    setStatus(result.message);
    setComplete(result.received);
  }

  return (
    <main data-testid={"page-main"}>
      <section
        data-testid={"get-featured-page"}
        className={"relative min-h-screen overflow-hidden pb-24 pt-32 sm:pt-40"}
      >
        <div
          aria-hidden={"true"}
          className={
            "pointer-events-none absolute -left-40 top-10 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(201,162,74,0.14),transparent_65%)] blur-2xl"
          }
        />
        <form
          className="relative mx-auto max-w-4xl px-5 sm:px-8"
          onSubmit={next}
          aria-busy={pending}
        >
          <div className={"mb-10 flex items-center justify-between gap-6"}>
            <p className="eyebrow">
              {complete
                ? "Get Featured · Complete"
                : `Get Featured · Step ${step} of 6`}
            </p>
            <a
              className={
                "inline-flex items-center gap-1.5 text-sm text-gold hover:underline"
              }
              data-testid={"gf-browse-pubs-link"}
              href={"/publications"}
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
                className={"lucide lucide-wand-sparkles h-4 w-4"}
                aria-hidden={"true"}
              >
                <path
                  d={
                    "m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72"
                  }
                />
                <path d={"m14 7 3 3"} />
                <path d={"M5 6v4"} />
                <path d={"M19 14v4"} />
                <path d={"M10 2v2"} />
                <path d={"M7 8H3"} />
                <path d={"M21 16h-4"} />
                <path d={"M11 3H9"} />
              </svg>
              {" Browse publications"}
            </a>
          </div>
          <div
            className={
              "h-1 w-full overflow-hidden rounded-full bg-[var(--line)]"
            }
            data-testid={"gf-progress"}
          >
            <div
              className={"h-full bg-[var(--gold)]"}
              style={{ width: `${(step / 6) * 100}%` }}
            />
          </div>
          <div
            className="relative mt-12 grid scroll-mt-28"
            ref={panel}
            onChange={change}
          >
            {step === 1 && (
              <div className="[grid-area:1/1]">
                <h1
                  className={
                    "f-serif mb-10 text-4xl text-[var(--cream)] sm:text-5xl"
                  }
                  data-testid={"gf-step-title"}
                >
                  {"Who is this PR for?"}
                </h1>
                <div className={"grid gap-5 sm:grid-cols-2"}>
                  <button
                    type="button"
                    onClick={() => chooseKind("brand")}
                    data-testid={"gf-who-brand"}
                    className={
                      "group relative flex flex-col items-start rounded-md border p-8 text-left backdrop-blur-md transition-[border-color,background-color,transform] duration-300 hover:-translate-y-1 sm:p-10 border-[var(--line)] bg-white/[0.03] hover:border-[var(--gold)]/60"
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
                      className={
                        "lucide lucide-building2 lucide-building-2 h-9 w-9 text-gold"
                      }
                      aria-hidden={"true"}
                    >
                      <path d={"M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"} />
                      <path d={"M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"} />
                      <path d={"M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"} />
                      <path d={"M10 6h4"} />
                      <path d={"M10 10h4"} />
                      <path d={"M10 14h4"} />
                      <path d={"M10 18h4"} />
                    </svg>
                    <span
                      className={
                        "f-serif mt-10 text-3xl text-[var(--cream)] sm:text-4xl"
                      }
                    >
                      {"Brand"}
                    </span>
                    <span className={"mt-2 text-mist"}>
                      {"A business, product or company."}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => chooseKind("individual")}
                    data-testid={"gf-who-individual"}
                    className={
                      "group relative flex flex-col items-start rounded-md border p-8 text-left backdrop-blur-md transition-[border-color,background-color,transform] duration-300 hover:-translate-y-1 sm:p-10 border-[var(--line)] bg-white/[0.03] hover:border-[var(--gold)]/60"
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
                      className={"lucide lucide-user-round h-9 w-9 text-gold"}
                      aria-hidden={"true"}
                    >
                      <circle cx={"12"} cy={"8"} r={"5"} />
                      <path d={"M20 21a8 8 0 0 0-16 0"} />
                    </svg>
                    <span
                      className={
                        "f-serif mt-10 text-3xl text-[var(--cream)] sm:text-4xl"
                      }
                    >
                      {"Individual"}
                    </span>
                    <span className={"mt-2 text-mist"}>
                      {"A founder, professional or personal brand."}
                    </span>
                  </button>
                </div>
              </div>
            )}
            {step === 2 &&
              (kind === "brand" ? (
                <BrandName fields={fields} />
              ) : (
                <PersonName fields={fields} />
              ))}
            {step === 3 && (
              <Budget
                presets={presets}
                value={budget}
                onSelect={setBudget}
                onSkip={() => {
                  setUsedRecommendations(true);
                  setStep(4);
                }}
              />
            )}
            {step === 4 && <Recommendations />}
            {step === 5 && (
              <PrTypes
                types={types}
                selected={selected}
                onToggle={(index) =>
                  setSelected((current) =>
                    current.includes(index)
                      ? current.filter((value) => value !== index)
                      : [...current, index],
                  )
                }
              />
            )}
            {step === 6 && !complete && <ReachYou fields={fields} />}
            {complete && (
              <div
                className="[grid-area:1/1] rounded-md border border-[var(--line)] bg-white/[0.03] p-6 sm:p-10"
                role="status"
              >
                <h1
                  tabIndex={-1}
                  className="f-serif text-4xl text-[var(--cream)] sm:text-5xl"
                >
                  Request received
                </h1>
                <p className="mt-4 text-mist">{status}</p>
                <a
                  href="/"
                  className="mt-6 inline-block text-sm text-gold underline underline-offset-4"
                >
                  Back to homepage
                </a>
              </div>
            )}
          </div>
          {status && !complete && (
            <p className="form-status" role="alert">
              {status}
            </p>
          )}
          {!complete && (
            <div
              className={
                "mt-12 flex items-center justify-between border-t border-[var(--line)] pt-8"
              }
            >
              <button
                type="button"
                disabled={step === 1 || pending}
                onClick={back}
                data-testid={"gf-back-btn"}
                className={
                  "inline-flex items-center gap-2 text-sm text-mist transition-colors hover:text-[var(--cream)] disabled:invisible"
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
                  className={"lucide lucide-arrow-left h-4 w-4"}
                  aria-hidden={"true"}
                >
                  <path d={"m12 19-7-7 7-7"} />
                  <path d={"M19 12H5"} />
                </svg>
                {" Back"}
              </button>
              <button
                type="submit"
                disabled={!canContinue || pending}
                data-testid={"gf-next-btn"}
                className={
                  "btn-shine inline-flex items-center gap-2 rounded-full bg-[var(--gold)] px-7 py-3.5 font-semibold text-[#07112a] transition-[background-color,opacity] hover:bg-[var(--gold-bright)] disabled:opacity-40"
                }
              >
                {pending
                  ? "Sending… "
                  : step === 6
                    ? "Get Featured "
                    : "Continue "}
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
                  className={"lucide lucide-arrow-right h-4 w-4"}
                  aria-hidden={"true"}
                >
                  <path d={"M5 12h14"} />
                  <path d={"m12 5 7 7-7 7"} />
                </svg>
              </button>
            </div>
          )}
        </form>
      </section>
    </main>
  );
}
