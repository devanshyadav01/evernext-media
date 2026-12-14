import { useEffect, useRef, useState } from "react";
import { paintHero } from "../interactions/hero.js";

export default function HeroSection() {
  const section = useRef(null);
  const [query, setQuery] = useState("");

  useEffect(() => paintHero(section.current), []);

  function scan(event) {
    event.preventDefault();
    if (query.trim())
      location.assign(`/get-featured?q=${encodeURIComponent(query.trim())}`);
  }

  return (
    <section
      ref={section}
      id={"top"}
      data-testid={"hero-section"}
      className={
        "relative overflow-hidden pb-24 pt-32 sm:pt-40 md:cursor-none md:[&_a]:cursor-none lg:pb-32"
      }
    >
      <div
        aria-hidden={"true"}
        className={"pointer-events-none absolute inset-0"}
      >
        <div
          className={
            "absolute -left-40 top-20 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(201,162,74,0.14),transparent_65%)] blur-2xl"
          }
        />
        <div
          className={
            "absolute -right-32 -top-20 h-[640px] w-[640px] rounded-full bg-[radial-gradient(circle,rgba(40,72,150,0.45),transparent_65%)] blur-2xl"
          }
        />
        <div
          className={
            "absolute bottom-0 left-1/3 h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,rgba(201,162,74,0.10),transparent_65%)] blur-2xl"
          }
        />
        <canvas
          aria-hidden={"true"}
          className={"pointer-events-none absolute inset-0 h-full w-full"}
        />
      </div>
      <div
        aria-hidden={"true"}
        data-testid={"hero-cursor"}
        className={
          "pointer-events-none absolute left-0 top-0 z-30 hidden rounded-full border border-[var(--gold)] transition-[width,height,opacity,background-color] duration-300 md:block opacity-0 h-8 w-8"
        }
        style={{
          transform: "translate3d(0px, 0px, 0px) translate(-50%, -50%)",
        }}
      >
        <span
          className={
            "absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--gold)]"
          }
        />
      </div>
      <div
        className={
          "relative mx-auto grid max-w-7xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-12"
        }
      >
        <div className={"lg:col-span-7"}>
          <p className={"eyebrow mb-8 flex items-center gap-3"}>
            <span className={"h-px w-10 bg-[var(--gold)]"} />
            {" PR & Media Features · Gurugram, Delhi NCR"}
          </p>
          <h1
            data-testid={"hero-headline"}
            className={
              "f-serif text-[3.2rem] font-semibold leading-[0.98] tracking-[-0.03em] text-[var(--cream)] sm:text-7xl lg:text-[4.9rem] xl:text-[5.6rem]"
            }
          >
            <span className={"block overflow-hidden pb-[0.08em]"}>
              <span className={"block"}>
                <span className={""}>{"Get your brand"}</span>
              </span>
            </span>
            <span className={"block overflow-hidden pb-[0.08em]"}>
              <span className={"block"}>
                <span className={"gold-shimmer italic"}>{"featured"}</span>
                <span className={""}>{" where"}</span>
              </span>
            </span>
            <span className={"block overflow-hidden pb-[0.08em]"}>
              <span className={"block"}>
                <span className={""}>{"it matters."}</span>
              </span>
            </span>
          </h1>
          <p
            className={
              "mt-8 max-w-xl text-base leading-relaxed text-mist sm:text-lg"
            }
          >
            {
              "We get brands and founders featured in leading publications through media features, brand stories and founder profiles that build credibility long after the article goes live."
            }
          </p>
          <form
            onSubmit={scan}
            className={
              "mt-8 flex max-w-lg items-center gap-2 rounded-full border border-[var(--line)] bg-white/[0.04] p-2 pl-5 backdrop-blur-md"
            }
          >
            <input
              data-testid={"hero-scan-input"}
              placeholder={"Scan my brand free — enter brand or website"}
              className={
                "w-full bg-transparent text-sm text-[var(--cream)] outline-none placeholder:text-[#8d9ab3]"
              }
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
            <button
              type="submit"
              disabled={!query.trim()}
              data-testid={"hero-scan-btn"}
              className={
                "btn-shine shrink-0 rounded-full bg-[var(--gold)] px-5 py-2.5 text-sm font-semibold text-[#07112a] transition-[background-color,opacity] hover:bg-[var(--gold-bright)] disabled:opacity-40"
              }
            >
              {"Scan free"}
            </button>
          </form>
          <div className={"mt-10 flex flex-wrap items-center gap-4"}>
            <a
              data-testid={"hero-get-featured-btn"}
              className={
                "btn-shine group inline-flex items-center gap-3 rounded-full bg-[var(--gold)] px-7 py-4 font-semibold text-[#07112a] transition-[background-color,transform] duration-300 hover:-translate-y-0.5 hover:bg-[var(--gold-bright)]"
              }
              href={"/get-featured"}
            >
              {"Get Featured"}
              <span
                className={
                  "grid h-7 w-7 place-items-center rounded-full bg-[#07112a] text-[var(--gold)] transition-transform duration-300 group-hover:rotate-45"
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
                  className={"lucide lucide-arrow-up-right h-4 w-4"}
                  aria-hidden={"true"}
                >
                  <path d={"M7 7h10v10"} />
                  <path d={"M7 17 17 7"} />
                </svg>
              </span>
            </a>
            <a
              href={
                "https://wa.me/918178733092?text=Hi%20EverNext%20Media%2C%20I'd%20like%20to%20get%20my%20brand%20featured."
              }
              target={"_blank"}
              rel={"noopener noreferrer"}
              data-testid={"hero-talk-to-us-btn"}
              className={
                "inline-flex items-center gap-2 rounded-full border border-[var(--line)] px-7 py-4 font-medium text-[var(--cream)] transition-[border-color,background-color] duration-300 hover:border-[var(--gold)] hover:bg-white/5"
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
                  "lucide lucide-message-circle h-5 w-5 text-[#25D366]"
                }
                aria-hidden={"true"}
              >
                <path d={"M7.9 20A9 9 0 1 0 4 16.1L2 22Z"} />
              </svg>
              {" Talk to Us"}
            </a>
          </div>
          <p
            className={
              "f-mono mt-12 text-xs uppercase tracking-[0.25em] text-mist"
            }
            data-testid={"hero-trust-line"}
          >
            {
              "Trusted with 500+ Google Business Profiles · 4 countries · PR-led 360° marketing"
            }
          </p>
        </div>
        <div className={"px-4 lg:col-span-5"}>
          <div
            className={
              "relative mx-auto w-full max-w-[420px] [perspective:1200px]"
            }
            data-testid={"hero-visual"}
          >
            <div className={"relative [transform-style:preserve-3d]"}>
              <div
                className={"relative aspect-[4/5] overflow-hidden"}
                style={{ clipPath: "inset(0 round 220px 220px 8px 8px)" }}
              >
                <img
                  alt={"Founder being interviewed for a media feature"}
                  className={
                    "h-full w-full object-cover object-top grayscale-[35%] contrast-[1.05]"
                  }
                  src={"/img/interview.jpg"}
                />
                <div
                  className={
                    "absolute inset-0 bg-[radial-gradient(circle_at_50%_25%,transparent_20%,rgba(7,17,42,0.85)_75%)]"
                  }
                />
                <div
                  className={
                    "absolute inset-0 bg-[#0b1b3a]/20 mix-blend-multiply"
                  }
                />
              </div>
              <div
                className={
                  "pointer-events-none absolute -inset-3 rounded-t-[230px] rounded-b-xl border border-[var(--line)]"
                }
                style={{ transform: "translateZ(-30px)" }}
              />
              <div
                className={
                  "absolute -bottom-6 -left-4 w-[78%] border border-[var(--line)] bg-[#f6f1e4] p-4 text-[#0b1b3a] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)] sm:-left-10"
                }
                data-testid={"hero-clipping-card"}
              >
                <p
                  className={
                    "f-mono text-[10px] uppercase tracking-[0.25em] text-[#8a6a22]"
                  }
                >
                  {"Feature · [Publication]"}
                </p>
                <p
                  className={"f-serif mt-2 text-lg font-semibold leading-snug"}
                >
                  {
                    '"The founder who turned a local idea into a city-wide story"'
                  }
                </p>
              </div>
              <div
                className={
                  "absolute -right-4 -top-4 grid h-28 w-28 place-items-center sm:-right-8"
                }
                style={{ transform: "translateZ(80px)" }}
              >
                <svg
                  viewBox={"0 0 100 100"}
                  className={"spin-slow absolute inset-0 h-full w-full"}
                >
                  <defs>
                    <path
                      id={"circ"}
                      d={"M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0"}
                    />
                  </defs>
                  <text
                    className={"f-mono"}
                    fontSize={"8.6"}
                    letterSpacing={"2.4"}
                    fill={"#C9A24A"}
                  >
                    <textPath href={"#circ"}>
                      {"YOUR 360° MARKETING PARTNER · "}
                    </textPath>
                  </text>
                </svg>
                <span className={"f-serif text-2xl italic text-gold"}>
                  {"EN"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
