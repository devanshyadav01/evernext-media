export default function ServicesSection() {
  return (
    <section
      id={"services"}
      data-testid={"services-section"}
      className={"mx-auto max-w-7xl px-5 py-24 sm:px-8 md:py-36"}
    >
      <div className={"mb-14 grid gap-6 md:mb-20 lg:grid-cols-12"}>
        <div className={"lg:col-span-7"}>
          <p className={"eyebrow mb-5"} data-testid={"services-eyebrow"}>
            {"Pillar 01 · Public Relations"}
          </p>
          <h2
            className={
              "f-serif text-3xl font-semibold leading-[1.02] tracking-tight text-[var(--cream)] sm:text-5xl lg:text-[3.4rem]"
            }
          >
            {"Stories that earn "}
            <em className={"text-gold"}>{"attention"}</em>
            {", coverage that earns trust."}
          </h2>
        </div>
        <div className={"lg:col-span-4 lg:col-start-9 lg:self-end"}>
          <p className={"text-base leading-relaxed text-mist md:text-lg"}>
            {
              "Public relations leads everything we do. We find your story, write it the way editors want it, and place it where your audience is reading."
            }
          </p>
        </div>
      </div>
      <div className={"grid grid-cols-12 gap-5"}>
        <article
          data-testid={"pr-service-features"}
          className={
            "group card-glow relative col-span-12 overflow-hidden rounded-md border border-[var(--line)] bg-[var(--navy-card)]/50 backdrop-blur-md transition-[border-color] duration-500 hover:border-[var(--gold)]/60 md:col-span-6 lg:col-span-7 "
          }
        >
          <div className={"relative overflow-hidden h-56 sm:h-64"}>
            <img
              alt={"Media Features"}
              loading={"lazy"}
              className={
                "h-full w-full object-cover grayscale-[40%] transition-transform duration-[1.2s] group-hover:scale-105"
              }
              src={"/img/magazine.jpg"}
            />
            <div
              className={
                "absolute inset-0 bg-gradient-to-t from-[#10244a] via-[#10244a]/30 to-transparent"
              }
            />
          </div>
          <div className={"relative flex h-full flex-col p-7 sm:p-9"}>
            <div className={"mb-8 flex items-center justify-between"}>
              <span
                className={
                  "grid h-11 w-11 place-items-center rounded-full border border-[var(--line)] text-gold"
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
                  className={"lucide lucide-newspaper h-5 w-5"}
                  aria-hidden={"true"}
                >
                  <path d={"M15 18h-5"} />
                  <path d={"M18 14h-8"} />
                  <path
                    d={
                      "M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-4 0v-9a2 2 0 0 1 2-2h2"
                    }
                  />
                  <rect width={"8"} height={"4"} x={"10"} y={"6"} rx={"1"} />
                </svg>
              </span>
              <span className={"f-mono text-xs text-mist"}>{"01"}</span>
            </div>
            <h3
              className={
                "f-serif text-2xl font-medium text-[var(--cream)] sm:text-[1.7rem]"
              }
            >
              {"Media Features"}
            </h3>
            <p
              className={"mt-4 max-w-md text-[15px] leading-relaxed text-mist"}
            >
              {
                "Brand and business features in news portals and business publications, written to make readers stop scrolling and start trusting."
              }
            </p>
            <a
              className={
                "mt-auto inline-flex items-center gap-2 pt-8 text-sm text-gold"
              }
              data-testid={"pr-service-features-cta"}
              href={"/get-featured"}
            >
              {"Get featured "}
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
                  "lucide lucide-arrow-up-right h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                }
                aria-hidden={"true"}
              >
                <path d={"M7 7h10v10"} />
                <path d={"M7 17 17 7"} />
              </svg>
            </a>
          </div>
        </article>
        <article
          data-testid={"pr-service-stories"}
          className={
            "group card-glow relative col-span-12 overflow-hidden rounded-md border border-[var(--line)] bg-[var(--navy-card)]/50 backdrop-blur-md transition-[border-color] duration-500 hover:border-[var(--gold)]/60 md:col-span-6 lg:col-span-5 "
          }
        >
          <div className={"relative overflow-hidden h-56 sm:h-64"}>
            <img
              alt={"Media Stories & Brand Storytelling"}
              loading={"lazy"}
              className={
                "h-full w-full object-cover grayscale-[40%] transition-transform duration-[1.2s] group-hover:scale-105"
              }
              src={"/img/hero.jpg"}
            />
            <div
              className={
                "absolute inset-0 bg-gradient-to-t from-[#10244a] via-[#10244a]/30 to-transparent"
              }
            />
          </div>
          <div className={"relative flex h-full flex-col p-7 sm:p-9"}>
            <div className={"mb-8 flex items-center justify-between"}>
              <span
                className={
                  "grid h-11 w-11 place-items-center rounded-full border border-[var(--line)] text-gold"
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
                  className={"lucide lucide-pen-line h-5 w-5"}
                  aria-hidden={"true"}
                >
                  <path d={"M12 20h9"} />
                  <path
                    d={
                      "M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z"
                    }
                  />
                </svg>
              </span>
              <span className={"f-mono text-xs text-mist"}>{"02"}</span>
            </div>
            <h3
              className={
                "f-serif text-2xl font-medium text-[var(--cream)] sm:text-[1.7rem]"
              }
            >
              {"Media Stories & Brand Storytelling"}
            </h3>
            <p
              className={"mt-4 max-w-md text-[15px] leading-relaxed text-mist"}
            >
              {
                "Story-led articles about your journey, the struggle, the turning point, the vision, told the way editors love to publish."
              }
            </p>
            <a
              className={
                "mt-auto inline-flex items-center gap-2 pt-8 text-sm text-gold"
              }
              data-testid={"pr-service-stories-cta"}
              href={"/get-featured"}
            >
              {"Get featured "}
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
                  "lucide lucide-arrow-up-right h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                }
                aria-hidden={"true"}
              >
                <path d={"M7 7h10v10"} />
                <path d={"M7 17 17 7"} />
              </svg>
            </a>
          </div>
        </article>
        <article
          data-testid={"pr-service-founders"}
          className={
            "group card-glow relative col-span-12 overflow-hidden rounded-md border border-[var(--line)] bg-[var(--navy-card)]/50 backdrop-blur-md transition-[border-color] duration-500 hover:border-[var(--gold)]/60 md:col-span-6 lg:col-span-4 "
          }
        >
          <div className={"relative flex h-full flex-col p-7 sm:p-9"}>
            <div className={"mb-8 flex items-center justify-between"}>
              <span
                className={
                  "grid h-11 w-11 place-items-center rounded-full border border-[var(--line)] text-gold"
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
                  className={"lucide lucide-mic h-5 w-5"}
                  aria-hidden={"true"}
                >
                  <path d={"M12 19v3"} />
                  <path d={"M19 10v2a7 7 0 0 1-14 0v-2"} />
                  <rect x={"9"} y={"2"} width={"6"} height={"13"} rx={"3"} />
                </svg>
              </span>
              <span className={"f-mono text-xs text-mist"}>{"03"}</span>
            </div>
            <h3
              className={
                "f-serif text-2xl font-medium text-[var(--cream)] sm:text-[1.7rem]"
              }
            >
              {"Founder & Entrepreneur Profiles"}
            </h3>
            <p
              className={"mt-4 max-w-md text-[15px] leading-relaxed text-mist"}
            >
              {
                "Interviews and profile pieces that position you, the person behind the brand, as a voice worth listening to."
              }
            </p>
            <a
              className={
                "mt-auto inline-flex items-center gap-2 pt-8 text-sm text-gold"
              }
              data-testid={"pr-service-founders-cta"}
              href={"/get-featured"}
            >
              {"Get featured "}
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
                  "lucide lucide-arrow-up-right h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                }
                aria-hidden={"true"}
              >
                <path d={"M7 7h10v10"} />
                <path d={"M7 17 17 7"} />
              </svg>
            </a>
          </div>
        </article>
        <article
          data-testid={"pr-service-press"}
          className={
            "group card-glow relative col-span-12 overflow-hidden rounded-md border border-[var(--line)] bg-[var(--navy-card)]/50 backdrop-blur-md transition-[border-color] duration-500 hover:border-[var(--gold)]/60 md:col-span-6 lg:col-span-4 "
          }
        >
          <div className={"relative flex h-full flex-col p-7 sm:p-9"}>
            <div className={"mb-8 flex items-center justify-between"}>
              <span
                className={
                  "grid h-11 w-11 place-items-center rounded-full border border-[var(--line)] text-gold"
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
                  className={"lucide lucide-send h-5 w-5"}
                  aria-hidden={"true"}
                >
                  <path
                    d={
                      "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"
                    }
                  />
                  <path d={"m21.854 2.147-10.94 10.939"} />
                </svg>
              </span>
              <span className={"f-mono text-xs text-mist"}>{"04"}</span>
            </div>
            <h3
              className={
                "f-serif text-2xl font-medium text-[var(--cream)] sm:text-[1.7rem]"
              }
            >
              {"Press Releases & Distribution"}
            </h3>
            <p
              className={"mt-4 max-w-md text-[15px] leading-relaxed text-mist"}
            >
              {
                "Launches, milestones and announcements written as crisp press releases and distributed to relevant media."
              }
            </p>
            <a
              className={
                "mt-auto inline-flex items-center gap-2 pt-8 text-sm text-gold"
              }
              data-testid={"pr-service-press-cta"}
              href={"/get-featured"}
            >
              {"Get featured "}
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
                  "lucide lucide-arrow-up-right h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                }
                aria-hidden={"true"}
              >
                <path d={"M7 7h10v10"} />
                <path d={"M7 17 17 7"} />
              </svg>
            </a>
          </div>
        </article>
        <article
          data-testid={"pr-service-awards"}
          className={
            "group card-glow relative col-span-12 overflow-hidden rounded-md border border-[var(--line)] bg-[var(--navy-card)]/50 backdrop-blur-md transition-[border-color] duration-500 hover:border-[var(--gold)]/60 md:col-span-6 lg:col-span-4 "
          }
        >
          <div className={"relative flex h-full flex-col p-7 sm:p-9"}>
            <div className={"mb-8 flex items-center justify-between"}>
              <span
                className={
                  "grid h-11 w-11 place-items-center rounded-full border border-[var(--line)] text-gold"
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
                  className={"lucide lucide-award h-5 w-5"}
                  aria-hidden={"true"}
                >
                  <path
                    d={
                      "m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"
                    }
                  />
                  <circle cx={"12"} cy={"8"} r={"6"} />
                </svg>
              </span>
              <span className={"f-mono text-xs text-mist"}>{"05"}</span>
            </div>
            <h3
              className={
                "f-serif text-2xl font-medium text-[var(--cream)] sm:text-[1.7rem]"
              }
            >
              {"Awards, Top 10 Lists & Recognition"}
            </h3>
            <p
              className={"mt-4 max-w-md text-[15px] leading-relaxed text-mist"}
            >
              {
                "Industry recognition features and curated list placements that give your brand a badge to be proud of."
              }
            </p>
            <a
              className={
                "mt-auto inline-flex items-center gap-2 pt-8 text-sm text-gold"
              }
              data-testid={"pr-service-awards-cta"}
              href={"/get-featured"}
            >
              {"Get featured "}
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
                  "lucide lucide-arrow-up-right h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                }
                aria-hidden={"true"}
              >
                <path d={"M7 7h10v10"} />
                <path d={"M7 17 17 7"} />
              </svg>
            </a>
          </div>
        </article>
        <article
          data-testid={"pr-service-digital"}
          className={
            "group card-glow relative col-span-12 overflow-hidden rounded-md border border-[var(--line)] bg-[var(--navy-card)]/50 backdrop-blur-md transition-[border-color] duration-500 hover:border-[var(--gold)]/60 md:col-span-6 lg:col-span-12 lg:grid lg:grid-cols-2"
          }
        >
          <div className={"relative overflow-hidden h-56 lg:order-2 lg:h-full"}>
            <img
              alt={"Digital PR & Online Reputation"}
              loading={"lazy"}
              className={
                "h-full w-full object-cover grayscale-[40%] transition-transform duration-[1.2s] group-hover:scale-105"
              }
              src={"/img/press.jpg"}
            />
            <div
              className={
                "absolute inset-0 bg-gradient-to-t from-[#10244a] via-[#10244a]/30 to-transparent"
              }
            />
          </div>
          <div className={"relative flex h-full flex-col p-7 sm:p-9"}>
            <div className={"mb-8 flex items-center justify-between"}>
              <span
                className={
                  "grid h-11 w-11 place-items-center rounded-full border border-[var(--line)] text-gold"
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
                  className={"lucide lucide-globe h-5 w-5"}
                  aria-hidden={"true"}
                >
                  <circle cx={"12"} cy={"12"} r={"10"} />
                  <path d={"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"} />
                  <path d={"M2 12h20"} />
                </svg>
              </span>
              <span className={"f-mono text-xs text-mist"}>{"06"}</span>
            </div>
            <h3
              className={
                "f-serif text-2xl font-medium text-[var(--cream)] sm:text-[1.7rem]"
              }
            >
              {"Digital PR & Online Reputation"}
            </h3>
            <p
              className={"mt-4 max-w-md text-[15px] leading-relaxed text-mist"}
            >
              {
                "Build what people find when they Google your name: coverage, profiles and positive search presence."
              }
            </p>
            <a
              className={
                "mt-auto inline-flex items-center gap-2 pt-8 text-sm text-gold"
              }
              data-testid={"pr-service-digital-cta"}
              href={"/get-featured"}
            >
              {"Get featured "}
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
                  "lucide lucide-arrow-up-right h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                }
                aria-hidden={"true"}
              >
                <path d={"M7 7h10v10"} />
                <path d={"M7 17 17 7"} />
              </svg>
            </a>
          </div>
        </article>
      </div>
      <div className={"mt-12 flex flex-wrap items-center gap-5"}>
        <a
          data-testid={"pr-section-get-featured-btn"}
          className={
            "inline-flex items-center gap-2 rounded-full bg-[var(--gold)] px-7 py-4 font-semibold text-[#07112a] transition-[background-color,transform] duration-300 hover:-translate-y-0.5 hover:bg-[var(--gold-bright)]"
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
        <a
          data-testid={"pr-section-browse-pubs-btn"}
          className={
            "inline-flex items-center gap-2 rounded-full border border-[var(--line)] px-7 py-4 font-medium text-[var(--cream)] transition-colors hover:border-[var(--gold)]"
          }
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
            className={"lucide lucide-file-text h-4 w-4 text-gold"}
            aria-hidden={"true"}
          >
            <path
              d={"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"}
            />
            <path d={"M14 2v4a2 2 0 0 0 2 2h4"} />
            <path d={"M10 9H8"} />
            <path d={"M16 13H8"} />
            <path d={"M16 17H8"} />
          </svg>
          {" Browse Publications & Pricing"}
        </a>
        <a
          data-testid={"pr-section-explore-link"}
          className={
            "text-sm text-mist underline-offset-4 hover:text-[var(--cream)] hover:underline"
          }
          href={"/pr"}
        >
          {"Explore our PR practice"}
        </a>
      </div>
    </section>
  );
}
