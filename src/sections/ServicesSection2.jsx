import { useEffect, useRef } from "react";

export default function ServicesSection2() {
  const art = useRef(null);

  useEffect(() => {
    if (!window.matchMedia("(max-width: 639px)").matches) return;
    const image = art.current;
    image.classList.add("service-art-pending");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || entry.intersectionRatio < 0.24) return;
        image.classList.remove("service-art-pending");
        observer.disconnect();
      },
      { threshold: 0.24 },
    );
    observer.observe(image);
    return () => observer.disconnect();
  }, []);

  return (
    <div className={"mx-auto max-w-7xl px-5 sm:px-8"}>
      <section
        id={"public-relations"}
        data-testid={"pillar-detail-public-relations"}
        className={"scroll-mt-28 border-t border-[var(--line)] py-20 md:py-28"}
      >
        <div className={"grid items-start gap-10 lg:grid-cols-12"}>
          <div className={"lg:col-span-5 "}>
            <div
              ref={art}
              className={
                "relative aspect-[4/3] overflow-hidden rounded-t-[160px] rounded-b-md border border-[var(--line)]"
              }
            >
              <img
                alt={"Public Relations"}
                loading={"lazy"}
                className={"h-full w-full object-cover grayscale-[40%]"}
                src={"/img/press.jpg"}
              />
              <div
                className={
                  "absolute inset-0 bg-gradient-to-t from-[#07112a]/80 to-transparent"
                }
              />
              <span
                className={
                  "f-serif absolute bottom-4 left-5 text-6xl italic text-gold"
                }
              >
                {"01"}
              </span>
            </div>
          </div>
          <div className={"lg:col-span-6 lg:col-start-7"}>
            <p
              className={
                "f-mono mb-4 inline-block rounded-full bg-[var(--gold)] px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-[#07112a]"
              }
            >
              {"Featured first · Our lead pillar"}
            </p>
            <h2
              className={
                "f-serif text-3xl text-[var(--cream)] sm:text-4xl lg:text-5xl"
              }
            >
              {"Public Relations"}
            </h2>
            <p className={"mt-4 text-lg text-mist"}>
              {
                "Media features, brand stories and founder profiles in leading publications."
              }
            </p>
            <ul className={"mt-8 grid gap-3 sm:grid-cols-2"}>
              <li className={"flex gap-3 text-[15px] text-[var(--cream)]/90"}>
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
                    "lucide lucide-check mt-0.5 h-4 w-4 shrink-0 text-gold"
                  }
                  aria-hidden={"true"}
                >
                  <path d={"M20 6 9 17l-5-5"} />
                </svg>
                {"Media features"}
              </li>
              <li className={"flex gap-3 text-[15px] text-[var(--cream)]/90"}>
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
                    "lucide lucide-check mt-0.5 h-4 w-4 shrink-0 text-gold"
                  }
                  aria-hidden={"true"}
                >
                  <path d={"M20 6 9 17l-5-5"} />
                </svg>
                {"Media stories / brand storytelling"}
              </li>
              <li className={"flex gap-3 text-[15px] text-[var(--cream)]/90"}>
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
                    "lucide lucide-check mt-0.5 h-4 w-4 shrink-0 text-gold"
                  }
                  aria-hidden={"true"}
                >
                  <path d={"M20 6 9 17l-5-5"} />
                </svg>
                {"Founder & individual profiles"}
              </li>
              <li className={"flex gap-3 text-[15px] text-[var(--cream)]/90"}>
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
                    "lucide lucide-check mt-0.5 h-4 w-4 shrink-0 text-gold"
                  }
                  aria-hidden={"true"}
                >
                  <path d={"M20 6 9 17l-5-5"} />
                </svg>
                {"Press releases"}
              </li>
              <li className={"flex gap-3 text-[15px] text-[var(--cream)]/90"}>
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
                    "lucide lucide-check mt-0.5 h-4 w-4 shrink-0 text-gold"
                  }
                  aria-hidden={"true"}
                >
                  <path d={"M20 6 9 17l-5-5"} />
                </svg>
                {"Media relations"}
              </li>
              <li className={"flex gap-3 text-[15px] text-[var(--cream)]/90"}>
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
                    "lucide lucide-check mt-0.5 h-4 w-4 shrink-0 text-gold"
                  }
                  aria-hidden={"true"}
                >
                  <path d={"M20 6 9 17l-5-5"} />
                </svg>
                {"Editorial placements"}
              </li>
              <li className={"flex gap-3 text-[15px] text-[var(--cream)]/90"}>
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
                    "lucide lucide-check mt-0.5 h-4 w-4 shrink-0 text-gold"
                  }
                  aria-hidden={"true"}
                >
                  <path d={"M20 6 9 17l-5-5"} />
                </svg>
                {"Thought leadership positioning"}
              </li>
              <li className={"flex gap-3 text-[15px] text-[var(--cream)]/90"}>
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
                    "lucide lucide-check mt-0.5 h-4 w-4 shrink-0 text-gold"
                  }
                  aria-hidden={"true"}
                >
                  <path d={"M20 6 9 17l-5-5"} />
                </svg>
                {"Crisis communication"}
              </li>
              <li className={"flex gap-3 text-[15px] text-[var(--cream)]/90"}>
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
                    "lucide lucide-check mt-0.5 h-4 w-4 shrink-0 text-gold"
                  }
                  aria-hidden={"true"}
                >
                  <path d={"M20 6 9 17l-5-5"} />
                </svg>
                {"Brand reputation monitoring"}
              </li>
              <li className={"flex gap-3 text-[15px] text-[var(--cream)]/90"}>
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
                    "lucide lucide-check mt-0.5 h-4 w-4 shrink-0 text-gold"
                  }
                  aria-hidden={"true"}
                >
                  <path d={"M20 6 9 17l-5-5"} />
                </svg>
                {"Spokesperson training"}
              </li>
            </ul>
            <a
              data-testid={"pillar-public-relations-cta"}
              className={
                "mt-10 inline-flex items-center gap-2 rounded-full border border-[var(--gold)] px-6 py-3 text-sm font-semibold text-gold transition-colors hover:bg-[var(--gold)] hover:text-[#07112a]"
              }
              href={"/get-featured"}
            >
              {"Get Featured "}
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
                className={"lucide lucide-arrow-up-right h-4 w-4"}
                aria-hidden={"true"}
              >
                <path d={"M7 7h10v10"} />
                <path d={"M7 17 17 7"} />
              </svg>
            </a>
          </div>
        </div>
      </section>
      <section
        id={"google-business-profile"}
        data-testid={"pillar-detail-google-business-profile"}
        className={"scroll-mt-28 border-t border-[var(--line)] py-20 md:py-28"}
      >
        <div className={"grid items-start gap-10 lg:grid-cols-12"}>
          <div className={"lg:col-span-5 lg:order-2 lg:col-start-8"}>
            <div
              className={
                "relative aspect-[4/3] overflow-hidden rounded-t-[160px] rounded-b-md border border-[var(--line)]"
              }
            >
              <img
                alt={"Google Business Profile Management"}
                loading={"lazy"}
                className={"h-full w-full object-cover grayscale-[40%]"}
                src={"/img/skyline.jpg"}
              />
              <div
                className={
                  "absolute inset-0 bg-gradient-to-t from-[#07112a]/80 to-transparent"
                }
              />
              <span
                className={
                  "f-serif absolute bottom-4 left-5 text-6xl italic text-gold"
                }
              >
                {"02"}
              </span>
            </div>
          </div>
          <div className={"lg:col-span-6 lg:order-1"}>
            <h2
              className={
                "f-serif text-3xl text-[var(--cream)] sm:text-4xl lg:text-5xl"
              }
            >
              {"Google Business Profile Management"}
            </h2>
            <p className={"mt-4 text-lg text-mist"}>
              {
                "Our flagship: 500+ profiles managed and turned into revenue engines."
              }
            </p>
            <ul className={"mt-8 grid gap-3 sm:grid-cols-2"}>
              <li className={"flex gap-3 text-[15px] text-[var(--cream)]/90"}>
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
                    "lucide lucide-check mt-0.5 h-4 w-4 shrink-0 text-gold"
                  }
                  aria-hidden={"true"}
                >
                  <path d={"M20 6 9 17l-5-5"} />
                </svg>
                {"Profile optimisation"}
              </li>
              <li className={"flex gap-3 text-[15px] text-[var(--cream)]/90"}>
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
                    "lucide lucide-check mt-0.5 h-4 w-4 shrink-0 text-gold"
                  }
                  aria-hidden={"true"}
                >
                  <path d={"M20 6 9 17l-5-5"} />
                </svg>
                {"Content management"}
              </li>
              <li className={"flex gap-3 text-[15px] text-[var(--cream)]/90"}>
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
                    "lucide lucide-check mt-0.5 h-4 w-4 shrink-0 text-gold"
                  }
                  aria-hidden={"true"}
                >
                  <path d={"M20 6 9 17l-5-5"} />
                </svg>
                {"Review management"}
              </li>
              <li className={"flex gap-3 text-[15px] text-[var(--cream)]/90"}>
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
                    "lucide lucide-check mt-0.5 h-4 w-4 shrink-0 text-gold"
                  }
                  aria-hidden={"true"}
                >
                  <path d={"M20 6 9 17l-5-5"} />
                </svg>
                {"Insights & analytics"}
              </li>
            </ul>
            <a
              data-testid={"pillar-google-business-profile-cta"}
              className={
                "mt-10 inline-flex items-center gap-2 rounded-full border border-[var(--gold)] px-6 py-3 text-sm font-semibold text-gold transition-colors hover:bg-[var(--gold)] hover:text-[#07112a]"
              }
              href={"/contact"}
            >
              {"Discuss this pillar "}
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
                className={"lucide lucide-arrow-up-right h-4 w-4"}
                aria-hidden={"true"}
              >
                <path d={"M7 7h10v10"} />
                <path d={"M7 17 17 7"} />
              </svg>
            </a>
          </div>
        </div>
        <div data-testid={"gbp-section"} className={"mt-16 space-y-16"}>
          <div className={""}>
            <p className={"eyebrow mb-4"}>
              {"Flagship · 500+ profiles managed"}
            </p>
            <h3
              className={
                "f-serif text-3xl text-[var(--cream)] sm:text-4xl lg:text-5xl"
              }
            >
              {"Turn Your GBP Into a "}
              <em className={"text-gold"}>{"Revenue Engine"}</em>
            </h3>
          </div>
          <div
            className={
              "grid grid-cols-2 gap-px overflow-hidden rounded-md border border-[var(--line)] bg-[var(--line)] lg:grid-cols-4"
            }
          >
            <div className={"bg-[#07112a] p-6"}>
              <p className={"f-serif text-4xl text-gold sm:text-5xl"}>
                {"46%"}
              </p>
              <p className={"mt-2 text-sm text-mist"}>
                {"of searches have local intent"}
              </p>
            </div>
            <div className={"bg-[#07112a] p-6"}>
              <p className={"f-serif text-4xl text-gold sm:text-5xl"}>
                {"76%"}
              </p>
              <p className={"mt-2 text-sm text-mist"}>
                {"visit within 24 hrs"}
              </p>
            </div>
            <div className={"bg-[#07112a] p-6"}>
              <p className={"f-serif text-4xl text-gold sm:text-5xl"}>
                {"60%+"}
              </p>
              <p className={"mt-2 text-sm text-mist"}>
                {"convert within 24 hrs"}
              </p>
            </div>
            <div className={"bg-[#07112a] p-6"}>
              <p className={"f-serif text-4xl text-gold sm:text-5xl"}>
                {"28%"}
              </p>
              <p className={"mt-2 text-sm text-mist"}>
                {"YoY growth in India's local digital ad spend"}
              </p>
            </div>
          </div>
          <div>
            <p className={"eyebrow mb-6"}>{"The 4-Pillar GBP System"}</p>
            <div className={"grid gap-5 md:grid-cols-2"}>
              <div
                className={
                  "card-glow flex flex-col rounded-md border border-[var(--line)] bg-white/[0.03] p-7 backdrop-blur-md"
                }
              >
                <span className={"f-mono text-xs text-gold"}>{"01"}</span>
                <h4
                  className={"f-serif mt-3 text-2xl text-[var(--cream)]"}
                  data-testid={"gbp-pillar-0"}
                >
                  {"Profile Optimization Engine"}
                </h4>
                <p className={"mt-2 text-sm leading-relaxed text-mist"}>
                  {
                    "Keyword strategy, category selection, media management and NAP accuracy audit."
                  }
                </p>
                <div
                  className={
                    "mt-6 flex items-baseline gap-3 border-t border-[var(--line)] pt-4"
                  }
                >
                  <span className={"f-serif text-2xl text-gold"}>{"7×"}</span>
                  <span className={"text-xs text-mist"}>
                    {"more clicks for complete profiles"}
                  </span>
                </div>
              </div>
              <div
                className={
                  "card-glow flex flex-col rounded-md border border-[var(--line)] bg-white/[0.03] p-7 backdrop-blur-md"
                }
              >
                <span className={"f-mono text-xs text-gold"}>{"02"}</span>
                <h4
                  className={"f-serif mt-3 text-2xl text-[var(--cream)]"}
                  data-testid={"gbp-pillar-1"}
                >
                  {"Content Management Suite"}
                </h4>
                <p className={"mt-2 text-sm leading-relaxed text-mist"}>
                  {
                    "Monthly calendar, posts, offers, updates and events that keep your profile alive."
                  }
                </p>
                <div
                  className={
                    "mt-6 flex items-baseline gap-3 border-t border-[var(--line)] pt-4"
                  }
                >
                  <span className={"f-serif text-2xl text-gold"}>{"9%"}</span>
                  <span className={"text-xs text-mist"}>
                    {"more impressions for active profiles"}
                  </span>
                </div>
              </div>
              <div
                className={
                  "card-glow flex flex-col rounded-md border border-[var(--line)] bg-white/[0.03] p-7 backdrop-blur-md"
                }
              >
                <span className={"f-mono text-xs text-gold"}>{"03"}</span>
                <h4
                  className={"f-serif mt-3 text-2xl text-[var(--cream)]"}
                  data-testid={"gbp-pillar-2"}
                >
                  {"Review Management Center"}
                </h4>
                <p className={"mt-2 text-sm leading-relaxed text-mist"}>
                  {
                    "Real-time monitoring, brand-aligned responses and review generation."
                  }
                </p>
                <div
                  className={
                    "mt-6 flex items-baseline gap-3 border-t border-[var(--line)] pt-4"
                  }
                >
                  <span className={"f-serif text-2xl text-gold"}>
                    {"80 · 63 · 16"}
                  </span>
                  <span className={"text-xs text-mist"}>
                    {"visits · directions · calls per review"}
                  </span>
                </div>
              </div>
              <div
                className={
                  "card-glow flex flex-col rounded-md border border-[var(--line)] bg-white/[0.03] p-7 backdrop-blur-md"
                }
              >
                <span className={"f-mono text-xs text-gold"}>{"04"}</span>
                <h4
                  className={"f-serif mt-3 text-2xl text-[var(--cream)]"}
                  data-testid={"gbp-pillar-3"}
                >
                  {"Insights & Analytics"}
                </h4>
                <p className={"mt-2 text-sm leading-relaxed text-mist"}>
                  {
                    "Monthly reports, competitive benchmarking and quarterly growth recommendations."
                  }
                </p>
                <div
                  className={
                    "mt-6 flex items-baseline gap-3 border-t border-[var(--line)] pt-4"
                  }
                >
                  <span className={"f-serif text-2xl text-gold"}>
                    {"Monthly"}
                  </span>
                  <span className={"text-xs text-mist"}>
                    {"branded performance reports"}
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div>
            <p className={"eyebrow mb-6"}>
              {"6 critical failure points we fix"}
            </p>
            <div className={"grid gap-4 sm:grid-cols-2 lg:grid-cols-3"}>
              <div
                className={
                  "card-glow rounded-md border border-[var(--line)] bg-[#07112a] p-6"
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
                  className={"lucide lucide-triangle-alert h-5 w-5 text-gold"}
                  aria-hidden={"true"}
                >
                  <path
                    d={
                      "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"
                    }
                  />
                  <path d={"M12 9v4"} />
                  <path d={"M12 17h.01"} />
                </svg>
                <h4
                  className={"mt-4 font-semibold text-[var(--cream)]"}
                  data-testid={"gbp-failure-0"}
                >
                  {"Verification Complexity"}
                </h4>
                <p className={"mt-1 text-sm text-mist"}>
                  {
                    "Stuck verifications and suspensions keep profiles invisible."
                  }
                </p>
              </div>
              <div
                className={
                  "card-glow rounded-md border border-[var(--line)] bg-[#07112a] p-6"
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
                  className={"lucide lucide-triangle-alert h-5 w-5 text-gold"}
                  aria-hidden={"true"}
                >
                  <path
                    d={
                      "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"
                    }
                  />
                  <path d={"M12 9v4"} />
                  <path d={"M12 17h.01"} />
                </svg>
                <h4
                  className={"mt-4 font-semibold text-[var(--cream)]"}
                  data-testid={"gbp-failure-1"}
                >
                  {"Multi-Location Inconsistency"}
                </h4>
                <p className={"mt-1 text-sm text-mist"}>
                  {"Mismatched names, hours and NAP data across branches."}
                </p>
              </div>
              <div
                className={
                  "card-glow rounded-md border border-[var(--line)] bg-[#07112a] p-6"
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
                  className={"lucide lucide-triangle-alert h-5 w-5 text-gold"}
                  aria-hidden={"true"}
                >
                  <path
                    d={
                      "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"
                    }
                  />
                  <path d={"M12 9v4"} />
                  <path d={"M12 17h.01"} />
                </svg>
                <h4
                  className={"mt-4 font-semibold text-[var(--cream)]"}
                  data-testid={"gbp-failure-2"}
                >
                  {"Review Overwhelm"}
                </h4>
                <p className={"mt-1 text-sm text-mist"}>
                  {"Unanswered reviews quietly erode trust and rankings."}
                </p>
              </div>
              <div
                className={
                  "card-glow rounded-md border border-[var(--line)] bg-[#07112a] p-6"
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
                  className={"lucide lucide-triangle-alert h-5 w-5 text-gold"}
                  aria-hidden={"true"}
                >
                  <path
                    d={
                      "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"
                    }
                  />
                  <path d={"M12 9v4"} />
                  <path d={"M12 17h.01"} />
                </svg>
                <h4
                  className={"mt-4 font-semibold text-[var(--cream)]"}
                  data-testid={"gbp-failure-3"}
                >
                  {"Content & Post Decay"}
                </h4>
                <p className={"mt-1 text-sm text-mist"}>
                  {"Stale profiles lose impressions to active competitors."}
                </p>
              </div>
              <div
                className={
                  "card-glow rounded-md border border-[var(--line)] bg-[#07112a] p-6"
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
                  className={"lucide lucide-triangle-alert h-5 w-5 text-gold"}
                  aria-hidden={"true"}
                >
                  <path
                    d={
                      "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"
                    }
                  />
                  <path d={"M12 9v4"} />
                  <path d={"M12 17h.01"} />
                </svg>
                <h4
                  className={"mt-4 font-semibold text-[var(--cream)]"}
                  data-testid={"gbp-failure-4"}
                >
                  {"Constant Algorithm Changes"}
                </h4>
                <p className={"mt-1 text-sm text-mist"}>
                  {"Local ranking rules shift faster than teams can track."}
                </p>
              </div>
              <div
                className={
                  "card-glow rounded-md border border-[var(--line)] bg-[#07112a] p-6"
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
                  className={"lucide lucide-triangle-alert h-5 w-5 text-gold"}
                  aria-hidden={"true"}
                >
                  <path
                    d={
                      "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"
                    }
                  />
                  <path d={"M12 9v4"} />
                  <path d={"M12 17h.01"} />
                </svg>
                <h4
                  className={"mt-4 font-semibold text-[var(--cream)]"}
                  data-testid={"gbp-failure-5"}
                >
                  {"Zero Analytics Visibility"}
                </h4>
                <p className={"mt-1 text-sm text-mist"}>
                  {"No clear picture of calls, directions and conversions."}
                </p>
              </div>
            </div>
          </div>
          <div
            className={
              "rounded-md border border-[var(--gold)]/60 bg-[var(--navy-card)] p-8 sm:p-10"
            }
          >
            <p className={"eyebrow mb-6"}>{"Results"}</p>
            <div className={"grid gap-8 sm:grid-cols-3"}>
              <div className={"flex items-start gap-3"}>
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
                    "lucide lucide-circle-check mt-2 h-5 w-5 shrink-0 text-gold"
                  }
                  aria-hidden={"true"}
                >
                  <circle cx={"12"} cy={"12"} r={"10"} />
                  <path d={"m9 12 2 2 4-4"} />
                </svg>
                <div>
                  <p className={"f-serif text-4xl text-[var(--cream)]"}>
                    {"+14%"}
                  </p>
                  <p className={"text-sm text-mist"}>{"more customers"}</p>
                </div>
              </div>
              <div className={"flex items-start gap-3"}>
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
                    "lucide lucide-circle-check mt-2 h-5 w-5 shrink-0 text-gold"
                  }
                  aria-hidden={"true"}
                >
                  <circle cx={"12"} cy={"12"} r={"10"} />
                  <path d={"m9 12 2 2 4-4"} />
                </svg>
                <div>
                  <p className={"f-serif text-4xl text-[var(--cream)]"}>
                    {"2.7×"}
                  </p>
                  <p className={"text-sm text-mist"}>{"more reputable"}</p>
                </div>
              </div>
              <div className={"flex items-start gap-3"}>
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
                    "lucide lucide-circle-check mt-2 h-5 w-5 shrink-0 text-gold"
                  }
                  aria-hidden={"true"}
                >
                  <circle cx={"12"} cy={"12"} r={"10"} />
                  <path d={"m9 12 2 2 4-4"} />
                </svg>
                <div>
                  <p className={"f-serif text-4xl text-[var(--cream)]"}>
                    {"+50%"}
                  </p>
                  <p className={"text-sm text-mist"}>{"lead increase"}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section
        id={"digital-marketing"}
        data-testid={"pillar-detail-digital-marketing"}
        className={"scroll-mt-28 border-t border-[var(--line)] py-20 md:py-28"}
      >
        <div className={"grid items-start gap-10 lg:grid-cols-12"}>
          <div className={"lg:col-span-5 "}>
            <div
              className={
                "relative aspect-[4/3] overflow-hidden rounded-t-[160px] rounded-b-md border border-[var(--line)]"
              }
            >
              <img
                alt={"Digital Marketing"}
                loading={"lazy"}
                className={"h-full w-full object-cover grayscale-[40%]"}
                src={"/img/hero.jpg"}
              />
              <div
                className={
                  "absolute inset-0 bg-gradient-to-t from-[#07112a]/80 to-transparent"
                }
              />
              <span
                className={
                  "f-serif absolute bottom-4 left-5 text-6xl italic text-gold"
                }
              >
                {"03"}
              </span>
            </div>
          </div>
          <div className={"lg:col-span-6 lg:col-start-7"}>
            <h2
              className={
                "f-serif text-3xl text-[var(--cream)] sm:text-4xl lg:text-5xl"
              }
            >
              {"Digital Marketing"}
            </h2>
            <p className={"mt-4 text-lg text-mist"}>
              {
                "Search, social, performance and platforms, run as one growth system."
              }
            </p>
            <ul className={"mt-8 grid gap-3 sm:grid-cols-2"}>
              <li className={"flex gap-3 text-[15px] text-[var(--cream)]/90"}>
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
                    "lucide lucide-check mt-0.5 h-4 w-4 shrink-0 text-gold"
                  }
                  aria-hidden={"true"}
                >
                  <path d={"M20 6 9 17l-5-5"} />
                </svg>
                {"SEO"}
              </li>
              <li className={"flex gap-3 text-[15px] text-[var(--cream)]/90"}>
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
                    "lucide lucide-check mt-0.5 h-4 w-4 shrink-0 text-gold"
                  }
                  aria-hidden={"true"}
                >
                  <path d={"M20 6 9 17l-5-5"} />
                </svg>
                {"PPC"}
              </li>
              <li className={"flex gap-3 text-[15px] text-[var(--cream)]/90"}>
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
                    "lucide lucide-check mt-0.5 h-4 w-4 shrink-0 text-gold"
                  }
                  aria-hidden={"true"}
                >
                  <path d={"M20 6 9 17l-5-5"} />
                </svg>
                {"Social media"}
              </li>
              <li className={"flex gap-3 text-[15px] text-[var(--cream)]/90"}>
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
                    "lucide lucide-check mt-0.5 h-4 w-4 shrink-0 text-gold"
                  }
                  aria-hidden={"true"}
                >
                  <path d={"M20 6 9 17l-5-5"} />
                </svg>
                {"Email campaigns"}
              </li>
              <li className={"flex gap-3 text-[15px] text-[var(--cream)]/90"}>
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
                    "lucide lucide-check mt-0.5 h-4 w-4 shrink-0 text-gold"
                  }
                  aria-hidden={"true"}
                >
                  <path d={"M20 6 9 17l-5-5"} />
                </svg>
                {"Content marketing"}
              </li>
              <li className={"flex gap-3 text-[15px] text-[var(--cream)]/90"}>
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
                    "lucide lucide-check mt-0.5 h-4 w-4 shrink-0 text-gold"
                  }
                  aria-hidden={"true"}
                >
                  <path d={"M20 6 9 17l-5-5"} />
                </svg>
                {"Website development"}
              </li>
              <li className={"flex gap-3 text-[15px] text-[var(--cream)]/90"}>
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
                    "lucide lucide-check mt-0.5 h-4 w-4 shrink-0 text-gold"
                  }
                  aria-hidden={"true"}
                >
                  <path d={"M20 6 9 17l-5-5"} />
                </svg>
                {"E-commerce"}
              </li>
              <li className={"flex gap-3 text-[15px] text-[var(--cream)]/90"}>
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
                    "lucide lucide-check mt-0.5 h-4 w-4 shrink-0 text-gold"
                  }
                  aria-hidden={"true"}
                >
                  <path d={"M20 6 9 17l-5-5"} />
                </svg>
                {"Analytics"}
              </li>
              <li className={"flex gap-3 text-[15px] text-[var(--cream)]/90"}>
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
                    "lucide lucide-check mt-0.5 h-4 w-4 shrink-0 text-gold"
                  }
                  aria-hidden={"true"}
                >
                  <path d={"M20 6 9 17l-5-5"} />
                </svg>
                {"Zomato & Swiggy platform management for F&B brands"}
              </li>
            </ul>
            <a
              data-testid={"pillar-digital-marketing-cta"}
              className={
                "mt-10 inline-flex items-center gap-2 rounded-full border border-[var(--gold)] px-6 py-3 text-sm font-semibold text-gold transition-colors hover:bg-[var(--gold)] hover:text-[#07112a]"
              }
              href={"/contact"}
            >
              {"Discuss this pillar "}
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
                className={"lucide lucide-arrow-up-right h-4 w-4"}
                aria-hidden={"true"}
              >
                <path d={"M7 7h10v10"} />
                <path d={"M7 17 17 7"} />
              </svg>
            </a>
          </div>
        </div>
      </section>
      <section
        id={"influencer-ugc"}
        data-testid={"pillar-detail-influencer-ugc"}
        className={"scroll-mt-28 border-t border-[var(--line)] py-20 md:py-28"}
      >
        <div className={"grid items-start gap-10 lg:grid-cols-12"}>
          <div className={"lg:col-span-5 lg:order-2 lg:col-start-8"}>
            <div
              className={
                "relative aspect-[4/3] overflow-hidden rounded-t-[160px] rounded-b-md border border-[var(--line)]"
              }
            >
              <img
                alt={"Influencer & UGC"}
                loading={"lazy"}
                className={"h-full w-full object-cover grayscale-[40%]"}
                src={"/img/magazine.jpg"}
              />
              <div
                className={
                  "absolute inset-0 bg-gradient-to-t from-[#07112a]/80 to-transparent"
                }
              />
              <span
                className={
                  "f-serif absolute bottom-4 left-5 text-6xl italic text-gold"
                }
              >
                {"04"}
              </span>
            </div>
          </div>
          <div className={"lg:col-span-6 lg:order-1"}>
            <h2
              className={
                "f-serif text-3xl text-[var(--cream)] sm:text-4xl lg:text-5xl"
              }
            >
              {"Influencer & UGC"}
            </h2>
            <p className={"mt-4 text-lg text-mist"}>
              {
                "Creators, celebrities and communities that make people talk about you."
              }
            </p>
            <ul className={"mt-8 grid gap-3 sm:grid-cols-2"}>
              <li className={"flex gap-3 text-[15px] text-[var(--cream)]/90"}>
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
                    "lucide lucide-check mt-0.5 h-4 w-4 shrink-0 text-gold"
                  }
                  aria-hidden={"true"}
                >
                  <path d={"M20 6 9 17l-5-5"} />
                </svg>
                {"End-to-end influencer campaigns"}
              </li>
              <li className={"flex gap-3 text-[15px] text-[var(--cream)]/90"}>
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
                    "lucide lucide-check mt-0.5 h-4 w-4 shrink-0 text-gold"
                  }
                  aria-hidden={"true"}
                >
                  <path d={"M20 6 9 17l-5-5"} />
                </svg>
                {"Micro & macro networks"}
              </li>
              <li className={"flex gap-3 text-[15px] text-[var(--cream)]/90"}>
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
                    "lucide lucide-check mt-0.5 h-4 w-4 shrink-0 text-gold"
                  }
                  aria-hidden={"true"}
                >
                  <path d={"M20 6 9 17l-5-5"} />
                </svg>
                {"Celebrity bookings"}
              </li>
              <li className={"flex gap-3 text-[15px] text-[var(--cream)]/90"}>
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
                    "lucide lucide-check mt-0.5 h-4 w-4 shrink-0 text-gold"
                  }
                  aria-hidden={"true"}
                >
                  <path d={"M20 6 9 17l-5-5"} />
                </svg>
                {"Brand ambassador programs"}
              </li>
              <li className={"flex gap-3 text-[15px] text-[var(--cream)]/90"}>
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
                    "lucide lucide-check mt-0.5 h-4 w-4 shrink-0 text-gold"
                  }
                  aria-hidden={"true"}
                >
                  <path d={"M20 6 9 17l-5-5"} />
                </svg>
                {"UGC creator recruitment"}
              </li>
              <li className={"flex gap-3 text-[15px] text-[var(--cream)]/90"}>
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
                    "lucide lucide-check mt-0.5 h-4 w-4 shrink-0 text-gold"
                  }
                  aria-hidden={"true"}
                >
                  <path d={"M20 6 9 17l-5-5"} />
                </svg>
                {"Artist management"}
              </li>
              <li className={"flex gap-3 text-[15px] text-[var(--cream)]/90"}>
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
                    "lucide lucide-check mt-0.5 h-4 w-4 shrink-0 text-gold"
                  }
                  aria-hidden={"true"}
                >
                  <path d={"M20 6 9 17l-5-5"} />
                </svg>
                {"Community building"}
              </li>
            </ul>
            <a
              data-testid={"pillar-influencer-ugc-cta"}
              className={
                "mt-10 inline-flex items-center gap-2 rounded-full border border-[var(--gold)] px-6 py-3 text-sm font-semibold text-gold transition-colors hover:bg-[var(--gold)] hover:text-[#07112a]"
              }
              href={"/contact"}
            >
              {"Discuss this pillar "}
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
                className={"lucide lucide-arrow-up-right h-4 w-4"}
                aria-hidden={"true"}
              >
                <path d={"M7 7h10v10"} />
                <path d={"M7 17 17 7"} />
              </svg>
            </a>
          </div>
        </div>
      </section>
      <section
        id={"atl-btl"}
        data-testid={"pillar-detail-atl-btl"}
        className={"scroll-mt-28 border-t border-[var(--line)] py-20 md:py-28"}
      >
        <div className={"grid items-start gap-10 lg:grid-cols-12"}>
          <div className={"lg:col-span-5 "}>
            <div
              className={
                "relative aspect-[4/3] overflow-hidden rounded-t-[160px] rounded-b-md border border-[var(--line)]"
              }
            >
              <img
                alt={"Traditional — ATL & BTL"}
                loading={"lazy"}
                className={"h-full w-full object-cover grayscale-[40%]"}
                src={"/img/speaker.jpg"}
              />
              <div
                className={
                  "absolute inset-0 bg-gradient-to-t from-[#07112a]/80 to-transparent"
                }
              />
              <span
                className={
                  "f-serif absolute bottom-4 left-5 text-6xl italic text-gold"
                }
              >
                {"05"}
              </span>
            </div>
          </div>
          <div className={"lg:col-span-6 lg:col-start-7"}>
            <h2
              className={
                "f-serif text-3xl text-[var(--cream)] sm:text-4xl lg:text-5xl"
              }
            >
              {"Traditional — ATL & BTL"}
            </h2>
            <p className={"mt-4 text-lg text-mist"}>
              {
                "Screens, airwaves, streets and stages: mass reach done with taste."
              }
            </p>
            <ul className={"mt-8 grid gap-3 sm:grid-cols-2"}>
              <li className={"flex gap-3 text-[15px] text-[var(--cream)]/90"}>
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
                    "lucide lucide-check mt-0.5 h-4 w-4 shrink-0 text-gold"
                  }
                  aria-hidden={"true"}
                >
                  <path d={"M20 6 9 17l-5-5"} />
                </svg>
                {"TV & radio commercials"}
              </li>
              <li className={"flex gap-3 text-[15px] text-[var(--cream)]/90"}>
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
                    "lucide lucide-check mt-0.5 h-4 w-4 shrink-0 text-gold"
                  }
                  aria-hidden={"true"}
                >
                  <path d={"M20 6 9 17l-5-5"} />
                </svg>
                {"Print media"}
              </li>
              <li className={"flex gap-3 text-[15px] text-[var(--cream)]/90"}>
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
                    "lucide lucide-check mt-0.5 h-4 w-4 shrink-0 text-gold"
                  }
                  aria-hidden={"true"}
                >
                  <path d={"M20 6 9 17l-5-5"} />
                </svg>
                {"Outdoor billboards"}
              </li>
              <li className={"flex gap-3 text-[15px] text-[var(--cream)]/90"}>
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
                    "lucide lucide-check mt-0.5 h-4 w-4 shrink-0 text-gold"
                  }
                  aria-hidden={"true"}
                >
                  <path d={"M20 6 9 17l-5-5"} />
                </svg>
                {"Cinema & transit advertising"}
              </li>
              <li className={"flex gap-3 text-[15px] text-[var(--cream)]/90"}>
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
                    "lucide lucide-check mt-0.5 h-4 w-4 shrink-0 text-gold"
                  }
                  aria-hidden={"true"}
                >
                  <path d={"M20 6 9 17l-5-5"} />
                </svg>
                {"In-store activations"}
              </li>
              <li className={"flex gap-3 text-[15px] text-[var(--cream)]/90"}>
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
                    "lucide lucide-check mt-0.5 h-4 w-4 shrink-0 text-gold"
                  }
                  aria-hidden={"true"}
                >
                  <path d={"M20 6 9 17l-5-5"} />
                </svg>
                {"Trade shows"}
              </li>
              <li className={"flex gap-3 text-[15px] text-[var(--cream)]/90"}>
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
                    "lucide lucide-check mt-0.5 h-4 w-4 shrink-0 text-gold"
                  }
                  aria-hidden={"true"}
                >
                  <path d={"M20 6 9 17l-5-5"} />
                </svg>
                {"Roadshows"}
              </li>
              <li className={"flex gap-3 text-[15px] text-[var(--cream)]/90"}>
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
                    "lucide lucide-check mt-0.5 h-4 w-4 shrink-0 text-gold"
                  }
                  aria-hidden={"true"}
                >
                  <path d={"M20 6 9 17l-5-5"} />
                </svg>
                {"Experiential marketing"}
              </li>
            </ul>
            <a
              data-testid={"pillar-atl-btl-cta"}
              className={
                "mt-10 inline-flex items-center gap-2 rounded-full border border-[var(--gold)] px-6 py-3 text-sm font-semibold text-gold transition-colors hover:bg-[var(--gold)] hover:text-[#07112a]"
              }
              href={"/contact"}
            >
              {"Discuss this pillar "}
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
                className={"lucide lucide-arrow-up-right h-4 w-4"}
                aria-hidden={"true"}
              >
                <path d={"M7 7h10v10"} />
                <path d={"M7 17 17 7"} />
              </svg>
            </a>
          </div>
        </div>
      </section>
      <section
        id={"retail-marketing"}
        data-testid={"pillar-detail-retail-marketing"}
        className={"scroll-mt-28 border-t border-[var(--line)] py-20 md:py-28"}
      >
        <div className={"grid items-start gap-10 lg:grid-cols-12"}>
          <div className={"lg:col-span-5 lg:order-2 lg:col-start-8"}>
            <div
              className={
                "relative aspect-[4/3] overflow-hidden rounded-t-[160px] rounded-b-md border border-[var(--line)]"
              }
            >
              <img
                alt={"Retail Marketing"}
                loading={"lazy"}
                className={"h-full w-full object-cover grayscale-[40%]"}
                src={"/img/interview.jpg"}
              />
              <div
                className={
                  "absolute inset-0 bg-gradient-to-t from-[#07112a]/80 to-transparent"
                }
              />
              <span
                className={
                  "f-serif absolute bottom-4 left-5 text-6xl italic text-gold"
                }
              >
                {"06"}
              </span>
            </div>
          </div>
          <div className={"lg:col-span-6 lg:order-1"}>
            <h2
              className={
                "f-serif text-3xl text-[var(--cream)] sm:text-4xl lg:text-5xl"
              }
            >
              {"Retail Marketing"}
            </h2>
            <p className={"mt-4 text-lg text-mist"}>
              {
                "Stores that sell the brand story from the shelf to the checkout."
              }
            </p>
            <ul className={"mt-8 grid gap-3 sm:grid-cols-2"}>
              <li className={"flex gap-3 text-[15px] text-[var(--cream)]/90"}>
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
                    "lucide lucide-check mt-0.5 h-4 w-4 shrink-0 text-gold"
                  }
                  aria-hidden={"true"}
                >
                  <path d={"M20 6 9 17l-5-5"} />
                </svg>
                {"Store design"}
              </li>
              <li className={"flex gap-3 text-[15px] text-[var(--cream)]/90"}>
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
                    "lucide lucide-check mt-0.5 h-4 w-4 shrink-0 text-gold"
                  }
                  aria-hidden={"true"}
                >
                  <path d={"M20 6 9 17l-5-5"} />
                </svg>
                {"Visual merchandising"}
              </li>
              <li className={"flex gap-3 text-[15px] text-[var(--cream)]/90"}>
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
                    "lucide lucide-check mt-0.5 h-4 w-4 shrink-0 text-gold"
                  }
                  aria-hidden={"true"}
                >
                  <path d={"M20 6 9 17l-5-5"} />
                </svg>
                {"In-store promotions"}
              </li>
              <li className={"flex gap-3 text-[15px] text-[var(--cream)]/90"}>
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
                    "lucide lucide-check mt-0.5 h-4 w-4 shrink-0 text-gold"
                  }
                  aria-hidden={"true"}
                >
                  <path d={"M20 6 9 17l-5-5"} />
                </svg>
                {"Launch activations"}
              </li>
              <li className={"flex gap-3 text-[15px] text-[var(--cream)]/90"}>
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
                    "lucide lucide-check mt-0.5 h-4 w-4 shrink-0 text-gold"
                  }
                  aria-hidden={"true"}
                >
                  <path d={"M20 6 9 17l-5-5"} />
                </svg>
                {"Retail audits"}
              </li>
              <li className={"flex gap-3 text-[15px] text-[var(--cream)]/90"}>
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
                    "lucide lucide-check mt-0.5 h-4 w-4 shrink-0 text-gold"
                  }
                  aria-hidden={"true"}
                >
                  <path d={"M20 6 9 17l-5-5"} />
                </svg>
                {"Sales training"}
              </li>
              <li className={"flex gap-3 text-[15px] text-[var(--cream)]/90"}>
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
                    "lucide lucide-check mt-0.5 h-4 w-4 shrink-0 text-gold"
                  }
                  aria-hidden={"true"}
                >
                  <path d={"M20 6 9 17l-5-5"} />
                </svg>
                {"Trade marketing"}
              </li>
            </ul>
            <a
              data-testid={"pillar-retail-marketing-cta"}
              className={
                "mt-10 inline-flex items-center gap-2 rounded-full border border-[var(--gold)] px-6 py-3 text-sm font-semibold text-gold transition-colors hover:bg-[var(--gold)] hover:text-[#07112a]"
              }
              href={"/contact"}
            >
              {"Discuss this pillar "}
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
                className={"lucide lucide-arrow-up-right h-4 w-4"}
                aria-hidden={"true"}
              >
                <path d={"M7 7h10v10"} />
                <path d={"M7 17 17 7"} />
              </svg>
            </a>
          </div>
        </div>
      </section>
      <section
        id={"event-management"}
        data-testid={"pillar-detail-event-management"}
        className={"scroll-mt-28 border-t border-[var(--line)] py-20 md:py-28"}
      >
        <div className={"grid items-start gap-10 lg:grid-cols-12"}>
          <div className={"lg:col-span-5 "}>
            <div
              className={
                "relative aspect-[4/3] overflow-hidden rounded-t-[160px] rounded-b-md border border-[var(--line)]"
              }
            >
              <img
                alt={"Event Management"}
                loading={"lazy"}
                className={"h-full w-full object-cover grayscale-[40%]"}
                src={"/img/press.jpg"}
              />
              <div
                className={
                  "absolute inset-0 bg-gradient-to-t from-[#07112a]/80 to-transparent"
                }
              />
              <span
                className={
                  "f-serif absolute bottom-4 left-5 text-6xl italic text-gold"
                }
              >
                {"07"}
              </span>
            </div>
          </div>
          <div className={"lg:col-span-6 lg:col-start-7"}>
            <h2
              className={
                "f-serif text-3xl text-[var(--cream)] sm:text-4xl lg:text-5xl"
              }
            >
              {"Event Management"}
            </h2>
            <p className={"mt-4 text-lg text-mist"}>
              {"From AGMs to destination weddings, moments people remember."}
            </p>
            <ul className={"mt-8 grid gap-3 sm:grid-cols-2"}>
              <li className={"flex gap-3 text-[15px] text-[var(--cream)]/90"}>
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
                    "lucide lucide-check mt-0.5 h-4 w-4 shrink-0 text-gold"
                  }
                  aria-hidden={"true"}
                >
                  <path d={"M20 6 9 17l-5-5"} />
                </svg>
                {"Corporate events"}
              </li>
              <li className={"flex gap-3 text-[15px] text-[var(--cream)]/90"}>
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
                    "lucide lucide-check mt-0.5 h-4 w-4 shrink-0 text-gold"
                  }
                  aria-hidden={"true"}
                >
                  <path d={"M20 6 9 17l-5-5"} />
                </svg>
                {"AGMs"}
              </li>
              <li className={"flex gap-3 text-[15px] text-[var(--cream)]/90"}>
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
                    "lucide lucide-check mt-0.5 h-4 w-4 shrink-0 text-gold"
                  }
                  aria-hidden={"true"}
                >
                  <path d={"M20 6 9 17l-5-5"} />
                </svg>
                {"Brand launches"}
              </li>
              <li className={"flex gap-3 text-[15px] text-[var(--cream)]/90"}>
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
                    "lucide lucide-check mt-0.5 h-4 w-4 shrink-0 text-gold"
                  }
                  aria-hidden={"true"}
                >
                  <path d={"M20 6 9 17l-5-5"} />
                </svg>
                {"Store openings"}
              </li>
              <li className={"flex gap-3 text-[15px] text-[var(--cream)]/90"}>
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
                    "lucide lucide-check mt-0.5 h-4 w-4 shrink-0 text-gold"
                  }
                  aria-hidden={"true"}
                >
                  <path d={"M20 6 9 17l-5-5"} />
                </svg>
                {"Celebrity events"}
              </li>
              <li className={"flex gap-3 text-[15px] text-[var(--cream)]/90"}>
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
                    "lucide lucide-check mt-0.5 h-4 w-4 shrink-0 text-gold"
                  }
                  aria-hidden={"true"}
                >
                  <path d={"M20 6 9 17l-5-5"} />
                </svg>
                {"Destination weddings"}
              </li>
              <li className={"flex gap-3 text-[15px] text-[var(--cream)]/90"}>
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
                    "lucide lucide-check mt-0.5 h-4 w-4 shrink-0 text-gold"
                  }
                  aria-hidden={"true"}
                >
                  <path d={"M20 6 9 17l-5-5"} />
                </svg>
                {"Trade shows"}
              </li>
              <li className={"flex gap-3 text-[15px] text-[var(--cream)]/90"}>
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
                    "lucide lucide-check mt-0.5 h-4 w-4 shrink-0 text-gold"
                  }
                  aria-hidden={"true"}
                >
                  <path d={"M20 6 9 17l-5-5"} />
                </svg>
                {"Concerts"}
              </li>
              <li className={"flex gap-3 text-[15px] text-[var(--cream)]/90"}>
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
                    "lucide lucide-check mt-0.5 h-4 w-4 shrink-0 text-gold"
                  }
                  aria-hidden={"true"}
                >
                  <path d={"M20 6 9 17l-5-5"} />
                </svg>
                {"Festivals"}
              </li>
            </ul>
            <a
              data-testid={"pillar-event-management-cta"}
              className={
                "mt-10 inline-flex items-center gap-2 rounded-full border border-[var(--gold)] px-6 py-3 text-sm font-semibold text-gold transition-colors hover:bg-[var(--gold)] hover:text-[#07112a]"
              }
              href={"/contact"}
            >
              {"Discuss this pillar "}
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
                className={"lucide lucide-arrow-up-right h-4 w-4"}
                aria-hidden={"true"}
              >
                <path d={"M7 7h10v10"} />
                <path d={"M7 17 17 7"} />
              </svg>
            </a>
          </div>
        </div>
      </section>
      <section
        id={"add-ons"}
        data-testid={"addons-section"}
        className={"scroll-mt-28 border-t border-[var(--line)] py-20"}
      >
        <p className={"eyebrow mb-4"}>{"Add-ons"}</p>
        <div className={"grid gap-5 md:grid-cols-2"}>
          <div
            className={
              "rounded-md border border-[var(--line)] bg-white/[0.03] p-8 backdrop-blur-md"
            }
          >
            <h3 className={"f-serif text-3xl text-[var(--cream)]"}>
              {"Print & Production"}
            </h3>
            <div className={"mt-6 flex flex-wrap gap-2"}>
              <span
                className={
                  "rounded-full border border-[var(--line)] px-3 py-1.5 text-sm text-mist"
                }
              >
                {"Business cards"}
              </span>
              <span
                className={
                  "rounded-full border border-[var(--line)] px-3 py-1.5 text-sm text-mist"
                }
              >
                {"Brochures"}
              </span>
              <span
                className={
                  "rounded-full border border-[var(--line)] px-3 py-1.5 text-sm text-mist"
                }
              >
                {"Catalogs"}
              </span>
              <span
                className={
                  "rounded-full border border-[var(--line)] px-3 py-1.5 text-sm text-mist"
                }
              >
                {"Banners"}
              </span>
              <span
                className={
                  "rounded-full border border-[var(--line)] px-3 py-1.5 text-sm text-mist"
                }
              >
                {"Large-format printing"}
              </span>
              <span
                className={
                  "rounded-full border border-[var(--line)] px-3 py-1.5 text-sm text-mist"
                }
              >
                {"Packaging"}
              </span>
              <span
                className={
                  "rounded-full border border-[var(--line)] px-3 py-1.5 text-sm text-mist"
                }
              >
                {"Collateral"}
              </span>
            </div>
          </div>
          <div
            className={
              "rounded-md border border-[var(--line)] bg-white/[0.03] p-8 backdrop-blur-md"
            }
          >
            <h3 className={"f-serif text-3xl text-[var(--cream)]"}>
              {"Corporate Gifting"}
            </h3>
            <div className={"mt-6 flex flex-wrap gap-2"}>
              <span
                className={
                  "rounded-full border border-[var(--line)] px-3 py-1.5 text-sm text-mist"
                }
              >
                {"Curated hampers"}
              </span>
              <span
                className={
                  "rounded-full border border-[var(--line)] px-3 py-1.5 text-sm text-mist"
                }
              >
                {"Premium gifts"}
              </span>
              <span
                className={
                  "rounded-full border border-[var(--line)] px-3 py-1.5 text-sm text-mist"
                }
              >
                {"Festival gifting"}
              </span>
              <span
                className={
                  "rounded-full border border-[var(--line)] px-3 py-1.5 text-sm text-mist"
                }
              >
                {"Client appreciation"}
              </span>
              <span
                className={
                  "rounded-full border border-[var(--line)] px-3 py-1.5 text-sm text-mist"
                }
              >
                {"Employee recognition"}
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
