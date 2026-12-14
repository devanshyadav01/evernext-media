export default function InstaWallSection() {
  return (
    <section
      data-testid={"insta-wall-section"}
      className={"mx-auto max-w-7xl px-5 pb-24 sm:px-8 md:pb-32"}
    >
      <div className={"mb-14 grid gap-6 md:mb-20 lg:grid-cols-12"}>
        <div className={"lg:col-span-7"}>
          <p className={"eyebrow mb-5"} data-testid={"insta-eyebrow"}>
            {"Instagram"}
          </p>
          <h2
            className={
              "f-serif text-3xl font-semibold leading-[1.02] tracking-tight text-[var(--cream)] sm:text-5xl lg:text-[3.4rem]"
            }
          >
            {"Follow the hustle on "}
            <em className={"text-gold"}>{"@ever_next_media"}</em>
          </h2>
        </div>
        <div className={"lg:col-span-4 lg:col-start-9 lg:self-end"}>
          <p className={"text-base leading-relaxed text-mist md:text-lg"}>
            {
              "Client features, behind-the-scenes and win announcements as they happen."
            }
          </p>
        </div>
      </div>
      <div className={"grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6"}>
        <div className={""}>
          <a
            href={"https://www.instagram.com/ever_next_media/"}
            target={"_blank"}
            rel={"noopener noreferrer"}
            data-testid={"insta-tile-0"}
            className={
              "group relative flex aspect-square items-center justify-center overflow-hidden rounded-md border border-[var(--line)] transition-[border-color,transform] duration-500 hover:-translate-y-1 hover:border-[var(--gold)]"
            }
            style={{
              background:
                "radial-gradient(circle at 30% 30%, rgba(201, 162, 74, 0.35), rgba(7, 17, 42, 0.9) 70%)",
            }}
          >
            <span
              className={
                "f-serif text-4xl italic text-[var(--cream)]/90 transition-[transform,opacity] duration-500 group-hover:scale-110 group-hover:opacity-100 sm:text-5xl"
              }
            >
              {"EN"}
            </span>
            <span
              className={
                "absolute inset-0 grid place-items-center bg-gradient-to-tr from-[#c13584]/70 via-[#e1306c]/60 to-[#f77737]/60 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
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
                className={"lucide lucide-instagram h-7 w-7 text-white"}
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
            </span>
          </a>
        </div>
        <div className={""}>
          <a
            href={"https://www.instagram.com/ever_next_media/"}
            target={"_blank"}
            rel={"noopener noreferrer"}
            data-testid={"insta-tile-1"}
            className={
              "group relative flex aspect-square items-center justify-center overflow-hidden rounded-md border border-[var(--line)] transition-[border-color,transform] duration-500 hover:-translate-y-1 hover:border-[var(--gold)]"
            }
            style={{
              background:
                "radial-gradient(circle at 70% 20%, rgba(40, 72, 150, 0.7), rgba(7, 17, 42, 0.95) 70%)",
            }}
          >
            <span
              className={
                "f-serif text-4xl italic text-[var(--cream)]/90 transition-[transform,opacity] duration-500 group-hover:scale-110 group-hover:opacity-100 sm:text-5xl"
              }
            >
              {"★"}
            </span>
            <span
              className={
                "absolute inset-0 grid place-items-center bg-gradient-to-tr from-[#c13584]/70 via-[#e1306c]/60 to-[#f77737]/60 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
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
                className={"lucide lucide-instagram h-7 w-7 text-white"}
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
            </span>
          </a>
        </div>
        <div className={""}>
          <a
            href={"https://www.instagram.com/ever_next_media/"}
            target={"_blank"}
            rel={"noopener noreferrer"}
            data-testid={"insta-tile-2"}
            className={
              "group relative flex aspect-square items-center justify-center overflow-hidden rounded-md border border-[var(--line)] transition-[border-color,transform] duration-500 hover:-translate-y-1 hover:border-[var(--gold)]"
            }
            style={{
              background:
                "linear-gradient(135deg, rgba(201, 162, 74, 0.25), rgba(7, 17, 42, 0.9) 60%)",
            }}
          >
            <span
              className={
                "f-serif text-4xl italic text-[var(--cream)]/90 transition-[transform,opacity] duration-500 group-hover:scale-110 group-hover:opacity-100 sm:text-5xl"
              }
            >
              {"PR"}
            </span>
            <span
              className={
                "absolute inset-0 grid place-items-center bg-gradient-to-tr from-[#c13584]/70 via-[#e1306c]/60 to-[#f77737]/60 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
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
                className={"lucide lucide-instagram h-7 w-7 text-white"}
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
            </span>
          </a>
        </div>
        <div className={""}>
          <a
            href={"https://www.instagram.com/ever_next_media/"}
            target={"_blank"}
            rel={"noopener noreferrer"}
            data-testid={"insta-tile-3"}
            className={
              "group relative flex aspect-square items-center justify-center overflow-hidden rounded-md border border-[var(--line)] transition-[border-color,transform] duration-500 hover:-translate-y-1 hover:border-[var(--gold)]"
            }
            style={{
              background:
                "radial-gradient(circle at 20% 80%, rgba(229, 199, 107, 0.3), rgba(7, 17, 42, 0.92) 65%)",
            }}
          >
            <span
              className={
                "f-serif text-4xl italic text-[var(--cream)]/90 transition-[transform,opacity] duration-500 group-hover:scale-110 group-hover:opacity-100 sm:text-5xl"
              }
            >
              {"360°"}
            </span>
            <span
              className={
                "absolute inset-0 grid place-items-center bg-gradient-to-tr from-[#c13584]/70 via-[#e1306c]/60 to-[#f77737]/60 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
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
                className={"lucide lucide-instagram h-7 w-7 text-white"}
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
            </span>
          </a>
        </div>
        <div className={""}>
          <a
            href={"https://www.instagram.com/ever_next_media/"}
            target={"_blank"}
            rel={"noopener noreferrer"}
            data-testid={"insta-tile-4"}
            className={
              "group relative flex aspect-square items-center justify-center overflow-hidden rounded-md border border-[var(--line)] transition-[border-color,transform] duration-500 hover:-translate-y-1 hover:border-[var(--gold)]"
            }
            style={{
              background:
                "linear-gradient(160deg, rgba(40, 72, 150, 0.5), rgba(201, 162, 74, 0.25) 80%)",
            }}
          >
            <span
              className={
                "f-serif text-4xl italic text-[var(--cream)]/90 transition-[transform,opacity] duration-500 group-hover:scale-110 group-hover:opacity-100 sm:text-5xl"
              }
            >
              {"◆"}
            </span>
            <span
              className={
                "absolute inset-0 grid place-items-center bg-gradient-to-tr from-[#c13584]/70 via-[#e1306c]/60 to-[#f77737]/60 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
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
                className={"lucide lucide-instagram h-7 w-7 text-white"}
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
            </span>
          </a>
        </div>
        <div className={""}>
          <a
            href={"https://www.instagram.com/ever_next_media/"}
            target={"_blank"}
            rel={"noopener noreferrer"}
            data-testid={"insta-follow-tile"}
            className={
              "group flex aspect-square flex-col items-center justify-center gap-3 overflow-hidden rounded-md bg-[var(--gold)] p-4 text-center text-[#07112a] transition-transform duration-500 hover:-translate-y-1"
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
              className={"lucide lucide-instagram h-7 w-7"}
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
            <span
              className={
                "f-serif text-lg leading-tight break-words text-[#07112a] sm:text-xl"
              }
            >
              {"Follow @ever_next_media"}
            </span>
            <span className={"f-mono text-[10px] uppercase tracking-[0.2em]"}>
              {"Tap to open"}
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
