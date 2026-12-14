import { useEffect, useState } from "react";

export default function TestimonialsSection() {
  const [slide, setSlide] = useState(0);
  const advance = (step) => setSlide((current) => (current + step + 3) % 3);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => advance(1), 7000);
    return () => clearInterval(timer);
  }, []);
  return (
    <section
      data-testid={"testimonials-section"}
      className={"bg-[#081430] py-24 md:py-36"}
    >
      <div className={"mx-auto max-w-5xl px-5 sm:px-8"}>
        <p className={"eyebrow mb-10 text-center"}>{"In their words"}</p>
        <div className={"grid"}>
          <figure
            aria-hidden={slide !== 0}
            className="testimonial-slide [grid-area:1/1] text-center"
            data-testid="testimonial-0"
            style={{ opacity: slide === 0 ? 1 : 0 }}
          >
            <span className={"f-serif block text-7xl leading-none text-gold"}>
              {"“"}
            </span>
            <blockquote
              className={
                "f-serif text-2xl leading-snug text-[var(--cream)] sm:text-3xl lg:text-4xl"
              }
            >
              {
                "We had great food but no story out there. EverNext found our angle, and the feature brought in a crowd we had never reached before."
              }
            </blockquote>
            <figcaption className={"mt-8"}>
              <span className={"font-semibold text-[var(--cream)]"}>
                {"[Client Name]"}
              </span>
              <span className={"block text-sm text-mist"}>
                {"Owner, [Café Name], Gurugram"}
              </span>
            </figcaption>
          </figure>
          <figure
            aria-hidden={slide !== 1}
            className="testimonial-slide [grid-area:1/1] text-center"
            data-testid="testimonial-1"
            style={{ opacity: slide === 1 ? 1 : 0 }}
          >
            <span className={"f-serif block text-7xl leading-none text-gold"}>
              {"“"}
            </span>
            <blockquote
              className={
                "f-serif text-2xl leading-snug text-[var(--cream)] sm:text-3xl lg:text-4xl"
              }
            >
              {
                "The founder profile they wrote sounded exactly like me, only sharper. It's now the first thing investors see when they Google us."
              }
            </blockquote>
            <figcaption className={"mt-8"}>
              <span className={"font-semibold text-[var(--cream)]"}>
                {"[Client Name]"}
              </span>
              <span className={"block text-sm text-mist"}>
                {"Founder, [Startup Name]"}
              </span>
            </figcaption>
          </figure>
          <figure
            aria-hidden={slide !== 2}
            className="testimonial-slide [grid-area:1/1] text-center"
            data-testid="testimonial-2"
            style={{ opacity: slide === 2 ? 1 : 0 }}
          >
            <span className={"f-serif block text-7xl leading-none text-gold"}>
              {"“"}
            </span>
            <blockquote
              className={
                "f-serif text-2xl leading-snug text-[var(--cream)] sm:text-3xl lg:text-4xl"
              }
            >
              {
                "From the first call to the published story, everything was handled. The monthly coverage report makes it easy to see the value."
              }
            </blockquote>
            <figcaption className={"mt-8"}>
              <span className={"font-semibold text-[var(--cream)]"}>
                {"[Client Name]"}
              </span>
              <span className={"block text-sm text-mist"}>
                {"Director, [Jewellery Brand]"}
              </span>
            </figcaption>
          </figure>
        </div>
        <div className={"mt-12 flex items-center justify-center gap-6"}>
          <button
            onClick={() => advance(-1)}
            aria-label={"Previous"}
            data-testid={"testimonial-prev"}
            className={
              "grid h-12 w-12 place-items-center rounded-full border border-[var(--line)] text-[var(--cream)] transition-colors hover:border-[var(--gold)] hover:text-gold"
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
              className={"lucide lucide-arrow-left h-5 w-5"}
              aria-hidden={"true"}
            >
              <path d={"m12 19-7-7 7-7"} />
              <path d={"M19 12H5"} />
            </svg>
          </button>
          <div className={"flex gap-2"}>
            {[0, 1, 2].map((index) => (
              <span
                key={index}
                aria-hidden="true"
                className={`h-1 rounded-full transition-[width,background-color] duration-500 ${slide === index ? "w-8 bg-[var(--gold)]" : "w-3 bg-[var(--line)]"}`}
              />
            ))}
          </div>
          <button
            onClick={() => advance(1)}
            aria-label={"Next"}
            data-testid={"testimonial-next"}
            className={
              "grid h-12 w-12 place-items-center rounded-full border border-[var(--line)] text-[var(--cream)] transition-colors hover:border-[var(--gold)] hover:text-gold"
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
              className={"lucide lucide-arrow-right h-5 w-5"}
              aria-hidden={"true"}
            >
              <path d={"M5 12h14"} />
              <path d={"m12 5 7 7-7 7"} />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
