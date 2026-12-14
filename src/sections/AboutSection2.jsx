export default function AboutSection2() {
  return (
    <section className={"mx-auto max-w-7xl px-5 sm:px-8"}>
      <div
        className={
          "grid gap-10 border-t border-[var(--line)] pt-14 lg:grid-cols-12"
        }
      >
        <div className={"lg:col-span-5"}>
          <p
            className={"f-serif text-3xl italic text-gold sm:text-4xl"}
            data-testid={"about-slogan"}
          >
            {"One Partner. Infinite Possibilities."}
          </p>
        </div>
        <div
          className={
            "space-y-5 text-base leading-relaxed text-mist lg:col-span-6 lg:col-start-7 md:text-lg"
          }
        >
          <p>
            {
              "EverNext Media is headquartered in Gurugram, India, with a footprint across India, the Netherlands, Canada and the USA."
            }
          </p>
          <p>
            {
              "We lead with public relations, getting brands and founders featured in the media, and bring 7 service pillars together under one roof so every story is amplified across Google, social, creators, stores and stages."
            }
          </p>
          <p>
            {
              "With 500+ Google Business Profiles managed and 11+ industry verticals served, we're built to be the single partner behind your brand's growth."
            }
          </p>
        </div>
      </div>
    </section>
  );
}
