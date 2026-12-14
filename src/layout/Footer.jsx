export default function Footer() {
  return (
    <footer
      data-testid={"site-footer"}
      className={"border-t border-[var(--line)] bg-[#050d22] pt-20"}
    >
      <div className={"mx-auto max-w-7xl px-5 sm:px-8"}>
        <p
          className={
            "f-serif text-[13vw] leading-none tracking-tight text-[var(--cream)]/[0.07] lg:text-[9.5rem]"
          }
          aria-hidden={"true"}
        >
          {"EverNext Media"}
        </p>
        <div
          className={
            "mt-12 grid gap-12 border-t border-[var(--line)] py-14 md:grid-cols-12"
          }
        >
          <div className={"md:col-span-5"}>
            <a
              href={"/"}
              data-testid={"footer-logo"}
              className={"flex items-center gap-3"}
              aria-label={"EverNext Media home"}
            >
              <img
                alt={"EverNext Media"}
                className={"h-11 w-auto"}
                src={"/logo-en.webp"}
              />
            </a>
            <p className={"f-serif mt-6 text-2xl italic text-gold"}>
              {"Your 360° Marketing Partner"}
            </p>
            <p className={"mt-2 text-sm text-[var(--cream)]"}>
              {"One Partner. Infinite Possibilities."}
            </p>
            <p className={"mt-3 max-w-sm text-sm leading-relaxed text-mist"}>
              {
                "PR-led, 360° marketing from Gurugram to the world: India · Netherlands · Canada · USA."
              }
            </p>
            <ul className={"mt-5 space-y-1 text-xs text-mist"}>
              <li>
                <span className={"text-gold"}>{"India"}</span>
                {" · Mumbai · Delhi · Bengaluru · Gurugram · Hyderabad · Pune"}
              </li>
              <li>
                <span className={"text-gold"}>{"Netherlands"}</span>
                {" · Lelystad"}
              </li>
              <li>
                <span className={"text-gold"}>{"Canada"}</span>
              </li>
              <li>
                <span className={"text-gold"}>{"USA"}</span>
                {" · New Jersey"}
              </li>
            </ul>
          </div>
          <div className={"md:col-span-3"}>
            <p className={"eyebrow mb-5"}>{"Explore"}</p>
            <ul className={"space-y-3"}>
              <li>
                <a
                  data-testid={"footer-link-services"}
                  className={
                    "text-mist transition-colors hover:text-[var(--cream)]"
                  }
                  href={"/services"}
                >
                  {"Services"}
                </a>
              </li>
              <li>
                <a
                  data-testid={"footer-link-pr"}
                  className={
                    "text-mist transition-colors hover:text-[var(--cream)]"
                  }
                  href={"/pr"}
                >
                  {"PR"}
                </a>
              </li>
              <li>
                <a
                  data-testid={"footer-link-our-work"}
                  className={
                    "text-mist transition-colors hover:text-[var(--cream)]"
                  }
                  href={"/work"}
                >
                  {"Our Work"}
                </a>
              </li>
              <li>
                <a
                  data-testid={"footer-link-publications-&-pricing"}
                  className={
                    "text-mist transition-colors hover:text-[var(--cream)]"
                  }
                  href={"/publications"}
                >
                  {"Publications & Pricing"}
                </a>
              </li>
              <li>
                <a
                  data-testid={"footer-link-clients"}
                  className={
                    "text-mist transition-colors hover:text-[var(--cream)]"
                  }
                  href={"/clients"}
                >
                  {"Clients"}
                </a>
              </li>
              <li>
                <a
                  data-testid={"footer-link-about"}
                  className={
                    "text-mist transition-colors hover:text-[var(--cream)]"
                  }
                  href={"/about"}
                >
                  {"About"}
                </a>
              </li>
              <li>
                <a
                  data-testid={"footer-link-contact"}
                  className={
                    "text-mist transition-colors hover:text-[var(--cream)]"
                  }
                  href={"/contact"}
                >
                  {"Contact"}
                </a>
              </li>
              <li>
                <a
                  data-testid={"footer-link-get-featured"}
                  className={
                    "text-mist transition-colors hover:text-[var(--cream)]"
                  }
                  href={"/get-featured"}
                >
                  {"Get Featured"}
                </a>
              </li>
            </ul>
          </div>
          <div className={"md:col-span-4"}>
            <p className={"eyebrow mb-5"}>{"Connect"}</p>
            <p className={"text-sm text-mist"}>{"+91 81787 33092"}</p>
            <p className={"text-sm text-mist"}>{"info@evernextmedia.com"}</p>
            <div className={"mt-6 flex gap-3"}>
              <a
                href={"https://www.instagram.com/ever_next_media/"}
                aria-label={"instagram"}
                data-testid={"footer-social-instagram"}
                className={
                  "grid h-11 w-11 place-items-center rounded-full border border-[var(--line)] text-[var(--cream)] transition-[border-color,color,transform] duration-300 hover:-translate-y-0.5 hover:border-[var(--gold)] hover:text-gold"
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
                  className={"lucide lucide-instagram h-4 w-4"}
                  aria-hidden={"true"}
                >
                  <rect
                    width={"20"}
                    height={"20"}
                    x={"2"}
                    y={"2"}
                    rx={"5"}
                    ry={"5"}
                  />
                  <path d={"M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"} />
                  <line x1={"17.5"} x2={"17.51"} y1={"6.5"} y2={"6.5"} />
                </svg>
              </a>
              <a
                href={"#"}
                aria-label={"facebook"}
                data-testid={"footer-social-facebook"}
                className={
                  "grid h-11 w-11 place-items-center rounded-full border border-[var(--line)] text-[var(--cream)] transition-[border-color,color,transform] duration-300 hover:-translate-y-0.5 hover:border-[var(--gold)] hover:text-gold"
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
                  className={"lucide lucide-facebook h-4 w-4"}
                  aria-hidden={"true"}
                >
                  <path
                    d={
                      "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"
                    }
                  />
                </svg>
              </a>
              <a
                href={"https://www.linkedin.com/company/evernext-media/"}
                aria-label={"linkedin"}
                data-testid={"footer-social-linkedin"}
                className={
                  "grid h-11 w-11 place-items-center rounded-full border border-[var(--line)] text-[var(--cream)] transition-[border-color,color,transform] duration-300 hover:-translate-y-0.5 hover:border-[var(--gold)] hover:text-gold"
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
                  className={"lucide lucide-linkedin h-4 w-4"}
                  aria-hidden={"true"}
                >
                  <path
                    d={
                      "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"
                    }
                  />
                  <rect width={"4"} height={"12"} x={"2"} y={"9"} />
                  <circle cx={"4"} cy={"4"} r={"2"} />
                </svg>
              </a>
              <a
                href={"#"}
                aria-label={"youtube"}
                data-testid={"footer-social-youtube"}
                className={
                  "grid h-11 w-11 place-items-center rounded-full border border-[var(--line)] text-[var(--cream)] transition-[border-color,color,transform] duration-300 hover:-translate-y-0.5 hover:border-[var(--gold)] hover:text-gold"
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
                  className={"lucide lucide-youtube h-4 w-4"}
                  aria-hidden={"true"}
                >
                  <path
                    d={
                      "M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"
                    }
                  />
                  <path d={"m10 15 5-3-5-3z"} />
                </svg>
              </a>
              <a
                href={
                  "https://wa.me/918178733092?text=Hi%20EverNext%20Media%2C%20I'd%20like%20to%20get%20my%20brand%20featured."
                }
                target={"_blank"}
                rel={"noopener noreferrer"}
                aria-label={"whatsapp"}
                data-testid={"footer-social-whatsapp"}
                className={
                  "grid h-11 w-11 place-items-center rounded-full border border-[var(--line)] text-[#25D366] transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-[#25D366]"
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
                  className={"lucide lucide-message-circle h-4 w-4"}
                  aria-hidden={"true"}
                >
                  <path d={"M7.9 20A9 9 0 1 0 4 16.1L2 22Z"} />
                </svg>
              </a>
            </div>
          </div>
        </div>
        <div
          className={
            "flex flex-col gap-2 border-t border-[var(--line)] py-6 text-xs text-mist sm:flex-row sm:justify-between"
          }
        >
          <p data-testid={"footer-copyright"}>
            {"© 2026 EverNext Media. All rights reserved."}
          </p>
          <p>{"Gurugram · Delhi NCR · India"}</p>
        </div>
      </div>
    </footer>
  );
}
