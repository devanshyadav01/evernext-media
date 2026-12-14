export default function Header() {
  return (
    <header
      data-testid={"site-header"}
      className={
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,padding] duration-500 border-b border-transparent py-5"
      }
    >
      <div
        className={
          "mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8"
        }
      >
        <a
          href={"/"}
          data-testid={"brand-logo"}
          className={"flex items-center gap-3"}
          aria-label={"EverNext Media home"}
        >
          <img
            alt={"EverNext Media"}
            className={"h-11 w-auto"}
            src={"/logo-en.webp"}
          />
        </a>
        <nav className={"hidden items-center gap-9 lg:flex"}>
          <a
            data-testid={"nav-services"}
            className={
              "group relative text-sm transition-colors hover:text-[var(--cream)] text-mist"
            }
            href={"/services"}
          >
            {"Services"}
            <span
              className={
                "absolute -bottom-1 left-0 h-px bg-[var(--gold)] transition-[width] duration-300 group-hover:w-full w-0"
              }
            />
          </a>
          <a
            data-testid={"nav-pr"}
            className={
              "group relative text-sm transition-colors hover:text-[var(--cream)] text-mist"
            }
            href={"/pr"}
          >
            {"PR"}
            <span
              className={
                "absolute -bottom-1 left-0 h-px bg-[var(--gold)] transition-[width] duration-300 group-hover:w-full w-0"
              }
            />
          </a>
          <a
            data-testid={"nav-our-work"}
            className={
              "group relative text-sm transition-colors hover:text-[var(--cream)] text-mist"
            }
            href={"/work"}
          >
            {"Our Work"}
            <span
              className={
                "absolute -bottom-1 left-0 h-px bg-[var(--gold)] transition-[width] duration-300 group-hover:w-full w-0"
              }
            />
          </a>
          <a
            data-testid={"nav-publications-&-pricing"}
            className={
              "group relative text-sm transition-colors hover:text-[var(--cream)] text-mist"
            }
            href={"/publications"}
          >
            {"Publications & Pricing"}
            <span
              className={
                "absolute -bottom-1 left-0 h-px bg-[var(--gold)] transition-[width] duration-300 group-hover:w-full w-0"
              }
            />
          </a>
          <a
            data-testid={"nav-clients"}
            className={
              "group relative text-sm transition-colors hover:text-[var(--cream)] text-mist"
            }
            href={"/clients"}
          >
            {"Clients"}
            <span
              className={
                "absolute -bottom-1 left-0 h-px bg-[var(--gold)] transition-[width] duration-300 group-hover:w-full w-0"
              }
            />
          </a>
          <a
            data-testid={"nav-about"}
            className={
              "group relative text-sm transition-colors hover:text-[var(--cream)] text-mist"
            }
            href={"/about"}
          >
            {"About"}
            <span
              className={
                "absolute -bottom-1 left-0 h-px bg-[var(--gold)] transition-[width] duration-300 group-hover:w-full w-0"
              }
            />
          </a>
          <a
            data-testid={"nav-contact"}
            className={
              "group relative text-sm transition-colors hover:text-[var(--cream)] text-mist"
            }
            href={"/contact"}
          >
            {"Contact"}
            <span
              className={
                "absolute -bottom-1 left-0 h-px bg-[var(--gold)] transition-[width] duration-300 group-hover:w-full w-0"
              }
            />
          </a>
        </nav>
        <div className={"flex items-center gap-3"}>
          <a
            data-testid={"nav-get-featured-btn"}
            className={
              "btn-shine inline-flex items-center gap-2 rounded-full bg-[var(--gold)] px-4 py-2.5 text-sm font-semibold text-[#07112a] transition-[background-color,transform] duration-300 hover:-translate-y-0.5 hover:bg-[var(--gold-bright)] sm:px-5"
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
              className={"lucide lucide-arrow-up-right hidden h-4 w-4 sm:block"}
              aria-hidden={"true"}
            >
              <path d={"M7 7h10v10"} />
              <path d={"M7 17 17 7"} />
            </svg>
          </a>
          <button
            data-testid={"mobile-menu-toggle"}
            aria-label={"Toggle menu"}
            className={
              "grid h-11 w-11 place-items-center rounded-full border border-[var(--line)] text-[var(--cream)] lg:hidden"
            }
            aria-controls={"mobile-menu"}
            aria-expanded={"false"}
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
              className={"lucide lucide-menu h-5 w-5"}
              aria-hidden={"true"}
            >
              <path d={"M4 12h16"} />
              <path d={"M4 18h16"} />
              <path d={"M4 6h16"} />
            </svg>
          </button>
        </div>
      </div>
      <nav
        data-testid={"mobile-menu"}
        className={
          "mx-5 mt-3 rounded-2xl border border-[var(--line)] bg-[#07112a]/95 p-6 backdrop-blur-xl lg:hidden"
        }
        id={"mobile-menu"}
        hidden
      >
        <a
          data-testid={"mobile-nav-home"}
          className={
            "f-serif block border-b border-[var(--line)] py-3 text-2xl text-[var(--cream)] last:border-0"
          }
          href={"/"}
        >
          {"Home"}
        </a>
        <a
          data-testid={"mobile-nav-services"}
          className={
            "f-serif block border-b border-[var(--line)] py-3 text-2xl text-[var(--cream)] last:border-0"
          }
          href={"/services"}
        >
          {"Services"}
        </a>
        <a
          data-testid={"mobile-nav-pr"}
          className={
            "f-serif block border-b border-[var(--line)] py-3 text-2xl text-[var(--cream)] last:border-0"
          }
          href={"/pr"}
        >
          {"PR"}
        </a>
        <a
          data-testid={"mobile-nav-our-work"}
          className={
            "f-serif block border-b border-[var(--line)] py-3 text-2xl text-[var(--cream)] last:border-0"
          }
          href={"/work"}
        >
          {"Our Work"}
        </a>
        <a
          data-testid={"mobile-nav-publications-&-pricing"}
          className={
            "f-serif block border-b border-[var(--line)] py-3 text-2xl text-[var(--cream)] last:border-0"
          }
          href={"/publications"}
        >
          {"Publications & Pricing"}
        </a>
        <a
          data-testid={"mobile-nav-clients"}
          className={
            "f-serif block border-b border-[var(--line)] py-3 text-2xl text-[var(--cream)] last:border-0"
          }
          href={"/clients"}
        >
          {"Clients"}
        </a>
        <a
          data-testid={"mobile-nav-about"}
          className={
            "f-serif block border-b border-[var(--line)] py-3 text-2xl text-[var(--cream)] last:border-0"
          }
          href={"/about"}
        >
          {"About"}
        </a>
        <a
          data-testid={"mobile-nav-contact"}
          className={
            "f-serif block border-b border-[var(--line)] py-3 text-2xl text-[var(--cream)] last:border-0"
          }
          href={"/contact"}
        >
          {"Contact"}
        </a>
      </nav>
    </header>
  );
}
