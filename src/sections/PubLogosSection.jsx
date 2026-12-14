export default function PubLogosSection() {
  return (
    <section
      className={"mx-auto max-w-7xl px-5 py-20 sm:px-8"}
      data-testid={"pub-logos-section"}
    >
      <div className={""}>
        <p className={"eyebrow mb-4"}>{"Publications we work with"}</p>
        <h2
          className={
            "f-serif max-w-3xl text-3xl font-semibold leading-tight text-[var(--cream)] sm:text-4xl lg:text-5xl"
          }
        >
          {"Your story, in the publications India "}
          <em className={"text-gold"}>{"actually reads."}</em>
        </h2>
      </div>
      <div
        className={"mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5"}
      >
        <div className={""}>
          <div
            className={
              "group relative flex h-28 items-center justify-center overflow-hidden rounded-md border border-[var(--line)] bg-white/[0.03] px-6 backdrop-blur-md transition-[border-color,background-color] duration-500 hover:border-[var(--gold)]/60 hover:bg-white/[0.05]"
            }
            data-testid={"pub-logo-tile-0"}
          >
            <img
              alt={"Forbes logo"}
              loading={"lazy"}
              className={
                "max-h-12 max-w-[75%] object-contain opacity-90 transition-opacity duration-500 group-hover:opacity-100"
              }
              data-testid={"pub-logo-0"}
              src={"/publications/forbes.com.png"}
            />
            <span
              className={
                "f-mono absolute bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap text-[8px] uppercase tracking-[0.2em] text-transparent transition-colors duration-500 group-hover:text-mist"
              }
            >
              {"Forbes"}
            </span>
          </div>
        </div>
        <div className={""}>
          <div
            className={
              "group relative flex h-28 items-center justify-center overflow-hidden rounded-md border border-[var(--line)] bg-white/[0.03] px-6 backdrop-blur-md transition-[border-color,background-color] duration-500 hover:border-[var(--gold)]/60 hover:bg-white/[0.05]"
            }
            data-testid={"pub-logo-tile-1"}
          >
            <img
              alt={"The Economic Times logo"}
              loading={"lazy"}
              className={
                "max-h-12 max-w-[75%] object-contain opacity-90 transition-opacity duration-500 group-hover:opacity-100"
              }
              data-testid={"pub-logo-1"}
              src={"/publications/economictimes.indiatimes.com.png"}
            />
            <span
              className={
                "f-mono absolute bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap text-[8px] uppercase tracking-[0.2em] text-transparent transition-colors duration-500 group-hover:text-mist"
              }
            >
              {"The Economic Times"}
            </span>
          </div>
        </div>
        <div className={""}>
          <div
            className={
              "group relative flex h-28 items-center justify-center overflow-hidden rounded-md border border-[var(--line)] bg-white/[0.03] px-6 backdrop-blur-md transition-[border-color,background-color] duration-500 hover:border-[var(--gold)]/60 hover:bg-white/[0.05]"
            }
            data-testid={"pub-logo-tile-2"}
          >
            <img
              alt={"Times of India logo"}
              loading={"lazy"}
              className={
                "max-h-12 max-w-[75%] object-contain opacity-90 transition-opacity duration-500 group-hover:opacity-100"
              }
              data-testid={"pub-logo-2"}
              src={"/publications/indiatimes.com.png"}
            />
            <span
              className={
                "f-mono absolute bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap text-[8px] uppercase tracking-[0.2em] text-transparent transition-colors duration-500 group-hover:text-mist"
              }
            >
              {"Times of India"}
            </span>
          </div>
        </div>
        <div className={""}>
          <div
            className={
              "group relative flex h-28 items-center justify-center overflow-hidden rounded-md border border-[var(--line)] bg-white/[0.03] px-6 backdrop-blur-md transition-[border-color,background-color] duration-500 hover:border-[var(--gold)]/60 hover:bg-white/[0.05]"
            }
            data-testid={"pub-logo-tile-3"}
          >
            <img
              alt={"Hindustan Times logo"}
              loading={"lazy"}
              className={
                "max-h-12 max-w-[75%] object-contain opacity-90 transition-opacity duration-500 group-hover:opacity-100"
              }
              data-testid={"pub-logo-3"}
              src={"/publications/hindustantimes.com.png"}
            />
            <span
              className={
                "f-mono absolute bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap text-[8px] uppercase tracking-[0.2em] text-transparent transition-colors duration-500 group-hover:text-mist"
              }
            >
              {"Hindustan Times"}
            </span>
          </div>
        </div>
        <div className={""}>
          <div
            className={
              "group relative flex h-28 items-center justify-center overflow-hidden rounded-md border border-[var(--line)] bg-white/[0.03] px-6 backdrop-blur-md transition-[border-color,background-color] duration-500 hover:border-[var(--gold)]/60 hover:bg-white/[0.05]"
            }
            data-testid={"pub-logo-tile-4"}
          >
            <img
              alt={"India Today logo"}
              loading={"lazy"}
              className={
                "max-h-12 max-w-[75%] object-contain opacity-90 transition-opacity duration-500 group-hover:opacity-100"
              }
              data-testid={"pub-logo-4"}
              src={"/publications/indiatoday.in.png"}
            />
            <span
              className={
                "f-mono absolute bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap text-[8px] uppercase tracking-[0.2em] text-transparent transition-colors duration-500 group-hover:text-mist"
              }
            >
              {"India Today"}
            </span>
          </div>
        </div>
        <div className={""}>
          <div
            className={
              "group relative flex h-28 items-center justify-center overflow-hidden rounded-md border border-[var(--line)] bg-white/[0.03] px-6 backdrop-blur-md transition-[border-color,background-color] duration-500 hover:border-[var(--gold)]/60 hover:bg-white/[0.05]"
            }
            data-testid={"pub-logo-tile-5"}
          >
            <img
              alt={"Business Today logo"}
              loading={"lazy"}
              className={
                "max-h-12 max-w-[75%] object-contain opacity-90 transition-opacity duration-500 group-hover:opacity-100"
              }
              data-testid={"pub-logo-5"}
              src={"/publications/businesstoday.in.png"}
            />
            <span
              className={
                "f-mono absolute bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap text-[8px] uppercase tracking-[0.2em] text-transparent transition-colors duration-500 group-hover:text-mist"
              }
            >
              {"Business Today"}
            </span>
          </div>
        </div>
        <div className={""}>
          <div
            className={
              "group relative flex h-28 items-center justify-center overflow-hidden rounded-md border border-[var(--line)] bg-white/[0.03] px-6 backdrop-blur-md transition-[border-color,background-color] duration-500 hover:border-[var(--gold)]/60 hover:bg-white/[0.05]"
            }
            data-testid={"pub-logo-tile-6"}
          >
            <img
              alt={"The Hindu logo"}
              loading={"lazy"}
              className={
                "max-h-12 max-w-[75%] object-contain opacity-90 transition-opacity duration-500 group-hover:opacity-100"
              }
              data-testid={"pub-logo-6"}
              src={"/publications/thehindu.com.png"}
            />
            <span
              className={
                "f-mono absolute bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap text-[8px] uppercase tracking-[0.2em] text-transparent transition-colors duration-500 group-hover:text-mist"
              }
            >
              {"The Hindu"}
            </span>
          </div>
        </div>
        <div className={""}>
          <div
            className={
              "group relative flex h-28 items-center justify-center overflow-hidden rounded-md border border-[var(--line)] bg-white/[0.03] px-6 backdrop-blur-md transition-[border-color,background-color] duration-500 hover:border-[var(--gold)]/60 hover:bg-white/[0.05]"
            }
            data-testid={"pub-logo-tile-7"}
          >
            <img
              alt={"NDTV logo"}
              loading={"lazy"}
              className={
                "max-h-12 max-w-[75%] object-contain opacity-90 transition-opacity duration-500 group-hover:opacity-100"
              }
              data-testid={"pub-logo-7"}
              src={"/publications/ndtv.com.png"}
            />
            <span
              className={
                "f-mono absolute bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap text-[8px] uppercase tracking-[0.2em] text-transparent transition-colors duration-500 group-hover:text-mist"
              }
            >
              {"NDTV"}
            </span>
          </div>
        </div>
        <div className={""}>
          <div
            className={
              "group relative flex h-28 items-center justify-center overflow-hidden rounded-md border border-[var(--line)] bg-white/[0.03] px-6 backdrop-blur-md transition-[border-color,background-color] duration-500 hover:border-[var(--gold)]/60 hover:bg-white/[0.05]"
            }
            data-testid={"pub-logo-tile-8"}
          >
            <img
              alt={"Aaj Tak logo"}
              loading={"lazy"}
              className={
                "max-h-12 max-w-[75%] object-contain opacity-90 transition-opacity duration-500 group-hover:opacity-100"
              }
              data-testid={"pub-logo-8"}
              src={"/publications/aajtak.in.png"}
            />
            <span
              className={
                "f-mono absolute bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap text-[8px] uppercase tracking-[0.2em] text-transparent transition-colors duration-500 group-hover:text-mist"
              }
            >
              {"Aaj Tak"}
            </span>
          </div>
        </div>
        <div className={""}>
          <div
            className={
              "group relative flex h-28 items-center justify-center overflow-hidden rounded-md border border-[var(--line)] bg-white/[0.03] px-6 backdrop-blur-md transition-[border-color,background-color] duration-500 hover:border-[var(--gold)]/60 hover:bg-white/[0.05]"
            }
            data-testid={"pub-logo-tile-9"}
          >
            <img
              alt={"The Indian Express logo"}
              loading={"lazy"}
              className={
                "max-h-12 max-w-[75%] object-contain opacity-90 transition-opacity duration-500 group-hover:opacity-100"
              }
              data-testid={"pub-logo-9"}
              src={"/publications/indianexpress.com.png"}
            />
            <span
              className={
                "f-mono absolute bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap text-[8px] uppercase tracking-[0.2em] text-transparent transition-colors duration-500 group-hover:text-mist"
              }
            >
              {"The Indian Express"}
            </span>
          </div>
        </div>
        <div className={""}>
          <div
            className={
              "group relative flex h-28 items-center justify-center overflow-hidden rounded-md border border-[var(--line)] bg-white/[0.03] px-6 backdrop-blur-md transition-[border-color,background-color] duration-500 hover:border-[var(--gold)]/60 hover:bg-white/[0.05]"
            }
            data-testid={"pub-logo-tile-10"}
          >
            <img
              alt={"Mint logo"}
              loading={"lazy"}
              className={
                "max-h-12 max-w-[75%] object-contain opacity-90 transition-opacity duration-500 group-hover:opacity-100"
              }
              data-testid={"pub-logo-10"}
              src={"/publications/livemint.com.png"}
            />
            <span
              className={
                "f-mono absolute bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap text-[8px] uppercase tracking-[0.2em] text-transparent transition-colors duration-500 group-hover:text-mist"
              }
            >
              {"Mint"}
            </span>
          </div>
        </div>
        <div className={""}>
          <div
            className={
              "group relative flex h-28 items-center justify-center overflow-hidden rounded-md border border-[var(--line)] bg-white/[0.03] px-6 backdrop-blur-md transition-[border-color,background-color] duration-500 hover:border-[var(--gold)]/60 hover:bg-white/[0.05]"
            }
            data-testid={"pub-logo-tile-11"}
          >
            <img
              alt={"Business Standard logo"}
              loading={"lazy"}
              className={
                "max-h-12 max-w-[75%] object-contain opacity-90 transition-opacity duration-500 group-hover:opacity-100"
              }
              data-testid={"pub-logo-11"}
              src={"/publications/business-standard.com.png"}
            />
            <span
              className={
                "f-mono absolute bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap text-[8px] uppercase tracking-[0.2em] text-transparent transition-colors duration-500 group-hover:text-mist"
              }
            >
              {"Business Standard"}
            </span>
          </div>
        </div>
        <div className={""}>
          <div
            className={
              "group relative flex h-28 items-center justify-center overflow-hidden rounded-md border border-[var(--line)] bg-white/[0.03] px-6 backdrop-blur-md transition-[border-color,background-color] duration-500 hover:border-[var(--gold)]/60 hover:bg-white/[0.05]"
            }
            data-testid={"pub-logo-tile-12"}
          >
            <img
              alt={"ANI logo"}
              loading={"lazy"}
              className={
                "max-h-12 max-w-[75%] object-contain opacity-90 transition-opacity duration-500 group-hover:opacity-100"
              }
              data-testid={"pub-logo-12"}
              src={"/publications/aninews.in.png"}
            />
            <span
              className={
                "f-mono absolute bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap text-[8px] uppercase tracking-[0.2em] text-transparent transition-colors duration-500 group-hover:text-mist"
              }
            >
              {"ANI"}
            </span>
          </div>
        </div>
        <div className={""}>
          <div
            className={
              "group relative flex h-28 items-center justify-center overflow-hidden rounded-md border border-[var(--line)] bg-white/[0.03] px-6 backdrop-blur-md transition-[border-color,background-color] duration-500 hover:border-[var(--gold)]/60 hover:bg-white/[0.05]"
            }
            data-testid={"pub-logo-tile-13"}
          >
            <img
              alt={"PTI logo"}
              loading={"lazy"}
              className={
                "max-h-12 max-w-[75%] object-contain opacity-90 transition-opacity duration-500 group-hover:opacity-100"
              }
              data-testid={"pub-logo-13"}
              src={"/publications/ptinews.com.png"}
            />
            <span
              className={
                "f-mono absolute bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap text-[8px] uppercase tracking-[0.2em] text-transparent transition-colors duration-500 group-hover:text-mist"
              }
            >
              {"PTI"}
            </span>
          </div>
        </div>
        <div className={""}>
          <div
            className={
              "group relative flex h-28 items-center justify-center overflow-hidden rounded-md border border-[var(--line)] bg-white/[0.03] px-6 backdrop-blur-md transition-[border-color,background-color] duration-500 hover:border-[var(--gold)]/60 hover:bg-white/[0.05]"
            }
            data-testid={"pub-logo-tile-14"}
          >
            <img
              alt={"Sambad logo"}
              loading={"lazy"}
              className={
                "max-h-12 max-w-[75%] object-contain opacity-90 transition-opacity duration-500 group-hover:opacity-100"
              }
              data-testid={"pub-logo-14"}
              src={"/publications/sambadenglish.com.png"}
            />
            <span
              className={
                "f-mono absolute bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap text-[8px] uppercase tracking-[0.2em] text-transparent transition-colors duration-500 group-hover:text-mist"
              }
            >
              {"Sambad"}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
