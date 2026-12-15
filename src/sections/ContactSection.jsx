import { useRef, useState } from "react";
import ContactChoice from "../forms/ContactChoice.jsx";
import { useLeadSender } from "../forms/submitLead.js";

const services = [
  "Media Features",
  "Media Stories / Brand Storytelling",
  "Founder & Entrepreneur Profile",
  "Press Release & Distribution",
  "Awards & Top 10 Features",
  "Digital PR & Online Reputation",
  "Google Business Profile Management",
  "Digital Marketing (SEO, PPC, Social)",
  "Influencer & UGC",
  "Traditional ATL & BTL",
  "Retail Marketing",
  "Event Management",
  "Print & Production",
  "Corporate Gifting",
  "Not sure yet",
];
const publications = [
  "National news portal",
  "Business / startup publication",
  "Lifestyle & luxury magazine",
  "Regional / local media",
  "Industry-specific publication",
  "Open to recommendation",
];

export default function ContactSection() {
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState("");
  const sendLead = useLeadSender();
  const submissionActive = useRef(false);

  async function submit(event) {
    event.preventDefault();
    if (submissionActive.current) return;
    submissionActive.current = true;
    setPending(true);
    setStatus("");
    const result = await sendLead({
      kind: "contact",
      ...Object.fromEntries(new FormData(event.currentTarget)),
    });
    submissionActive.current = false;
    setPending(false);
    setStatus(result.message);
  }

  return (
    <section
      id={"contact"}
      data-testid={"contact-section"}
      className={"bg-[#081430] py-24 md:py-36"}
    >
      <div
        className={"mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-12"}
      >
        <div className={"lg:col-span-5"}>
          <p className={"eyebrow mb-5"}>{"Get featured"}</p>
          <h2
            className={
              "f-serif text-4xl leading-[1.05] text-[var(--cream)] sm:text-5xl"
            }
          >
            {"Your story deserves a "}
            <em className={"text-gold"}>{"headline."}</em>
          </h2>
          <p className={"mt-6 max-w-md leading-relaxed text-mist"}>
            {
              "Tell us about your brand. We'll come back with a story angle and the right publications for you."
            }
          </p>
          <a
            href={
              "https://wa.me/918178733092?text=Hi%20EverNext%20Media%2C%20I'd%20like%20to%20get%20my%20brand%20featured."
            }
            target={"_blank"}
            rel={"noopener noreferrer"}
            data-testid={"contact-whatsapp-btn"}
            className={
              "btn-shine mt-8 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 font-semibold text-[#07112a] transition-transform hover:-translate-y-0.5"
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
              className={"lucide lucide-message-circle h-5 w-5"}
              aria-hidden={"true"}
            >
              <path d={"M7.9 20A9 9 0 1 0 4 16.1L2 22Z"} />
            </svg>
            {" Chat on WhatsApp"}
          </a>
          <div className={"mt-10"}>
            <a
              href={"#map"}
              data-testid={"contact-address"}
              className={"group flex gap-4 border-b border-[var(--line)] py-5"}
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
                  "lucide lucide-map-pin mt-1 h-5 w-5 shrink-0 text-gold"
                }
                aria-hidden={"true"}
              >
                <path
                  d={
                    "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"
                  }
                />
                <circle cx={"12"} cy={"10"} r={"3"} />
              </svg>
              <span>
                <span
                  className={
                    "f-mono block text-[11px] uppercase tracking-[0.2em] text-mist"
                  }
                >
                  {"Office"}
                </span>
                <span
                  className={
                    "mt-1 block text-[var(--cream)] transition-colors group-hover:text-gold"
                  }
                >
                  {
                    "Level 3, BPTP Centra One, Golf Course Ext Rd, Sector 61, Gurugram, Haryana 122098"
                  }
                </span>
              </span>
            </a>
            <a
              href={"tel:918178733092"}
              data-testid={"contact-phone"}
              className={"group flex gap-4 border-b border-[var(--line)] py-5"}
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
                  "lucide lucide-phone mt-1 h-5 w-5 shrink-0 text-gold"
                }
                aria-hidden={"true"}
              >
                <path
                  d={
                    "M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"
                  }
                />
              </svg>
              <span>
                <span
                  className={
                    "f-mono block text-[11px] uppercase tracking-[0.2em] text-mist"
                  }
                >
                  {"Phone"}
                </span>
                <span
                  className={
                    "mt-1 block text-[var(--cream)] transition-colors group-hover:text-gold"
                  }
                >
                  {"+91 81787 33092"}
                </span>
              </span>
            </a>
            <a
              href={"mailto:info@evernextmedia.com"}
              data-testid={"contact-email"}
              className={"group flex gap-4 border-b border-[var(--line)] py-5"}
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
                className={"lucide lucide-mail mt-1 h-5 w-5 shrink-0 text-gold"}
                aria-hidden={"true"}
              >
                <path d={"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"} />
                <rect x={"2"} y={"4"} width={"20"} height={"16"} rx={"2"} />
              </svg>
              <span>
                <span
                  className={
                    "f-mono block text-[11px] uppercase tracking-[0.2em] text-mist"
                  }
                >
                  {"Email"}
                </span>
                <span
                  className={
                    "mt-1 block text-[var(--cream)] transition-colors group-hover:text-gold"
                  }
                >
                  {"info@evernextmedia.com"}
                </span>
              </span>
            </a>
          </div>
        </div>
        <div className={"lg:col-span-7"}>
          <form
            onSubmit={submit}
            data-testid={"contact-form"}
            className={
              "grid gap-7 rounded-md border border-[var(--line)] bg-[#07112a] p-6 sm:grid-cols-2 sm:p-10"
            }
          >
            <label className={"block"}>
              <span
                className={
                  "f-mono text-[11px] uppercase tracking-[0.2em] text-gold"
                }
              >
                {"Your name"}
              </span>
              <input
                required
                name="name"
                data-testid={"contact-name-input"}
                className={
                  "w-full border-0 border-b border-[var(--line)] bg-transparent px-0 py-3 text-[var(--cream)] placeholder:text-[#8d9ab3] outline-none transition-colors focus:border-[var(--gold)]"
                }
                placeholder={"Full name"}
                defaultValue={""}
              />
            </label>
            <label className={"block"}>
              <span
                className={
                  "f-mono text-[11px] uppercase tracking-[0.2em] text-gold"
                }
              >
                {"Brand / business"}
              </span>
              <input
                required
                name="brand"
                data-testid={"contact-business-input"}
                className={
                  "w-full border-0 border-b border-[var(--line)] bg-transparent px-0 py-3 text-[var(--cream)] placeholder:text-[#8d9ab3] outline-none transition-colors focus:border-[var(--gold)]"
                }
                placeholder={"Brand or business name"}
                defaultValue={""}
              />
            </label>
            <label className={"block"}>
              <span
                className={
                  "f-mono text-[11px] uppercase tracking-[0.2em] text-gold"
                }
              >
                {"Phone"}
              </span>
              <input
                required
                name="phone"
                data-testid={"contact-phone-input"}
                className={
                  "w-full border-0 border-b border-[var(--line)] bg-transparent px-0 py-3 text-[var(--cream)] placeholder:text-[#8d9ab3] outline-none transition-colors focus:border-[var(--gold)]"
                }
                placeholder={"+91"}
                type={"tel"}
                defaultValue={""}
              />
            </label>
            <label className={"block"}>
              <span
                className={
                  "f-mono text-[11px] uppercase tracking-[0.2em] text-gold"
                }
              >
                {"Email"}
              </span>
              <input
                required
                name="email"
                data-testid={"contact-email-input"}
                className={
                  "w-full border-0 border-b border-[var(--line)] bg-transparent px-0 py-3 text-[var(--cream)] placeholder:text-[#8d9ab3] outline-none transition-colors focus:border-[var(--gold)]"
                }
                placeholder={"you@brand.com"}
                type={"email"}
                defaultValue={""}
              />
            </label>
            <ContactChoice
              name="service"
              label="Service interested in"
              placeholder="Select a service"
              options={services}
              testId="contact-service-select"
            />
            <ContactChoice
              name="publication"
              label="Preferred publication type"
              placeholder="Select type"
              options={publications}
              testId="contact-publication-select"
            />
            <div className={"sm:col-span-2"}>
              <label className={"block"}>
                <span
                  className={
                    "f-mono text-[11px] uppercase tracking-[0.2em] text-gold"
                  }
                >
                  {"Your story, in a few lines"}
                </span>
                <textarea
                  rows={"3"}
                  name="message"
                  data-testid={"contact-message-input"}
                  className={
                    "w-full border-0 border-b border-[var(--line)] bg-transparent px-0 py-3 text-[var(--cream)] placeholder:text-[#8d9ab3] outline-none transition-colors focus:border-[var(--gold)] resize-none"
                  }
                  placeholder={"What makes your brand worth writing about?"}
                ></textarea>
              </label>
            </div>
            <button
              disabled={pending}
              data-testid={"contact-submit-btn"}
              className={
                "btn-shine inline-flex items-center justify-center gap-2 rounded-full bg-[var(--gold)] px-8 py-4 font-semibold text-[#07112a] transition-[background-color,transform] duration-300 hover:-translate-y-0.5 hover:bg-[var(--gold-bright)] disabled:opacity-60 sm:col-span-2 sm:justify-self-start"
              }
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
            </button>
            {status && (
              <p role="status" className="form-status sm:col-span-2">
                {status}
              </p>
            )}
          </form>
          <div
            id={"map"}
            className={
              "mt-5 grid gap-4 overflow-hidden rounded-md border border-[var(--line)] lg:grid-cols-12"
            }
          >
            <iframe
              title={"EverNext Media office location"}
              data-testid={"contact-map"}
              src={
                "https://www.google.com/maps?q=BPTP%20Centra%20One%2C%20Golf%20Course%20Ext%20Rd%2C%20Sector%2061%2C%20Gurugram%2C%20Haryana%20122098&output=embed"
              }
              className={
                "h-64 w-full grayscale invert-[0.9] hue-rotate-180 lg:col-span-8"
              }
              loading="eager"
              referrerPolicy={"no-referrer-when-downgrade"}
            />
            <a
              href={"https://share.google/k0FoDs9PR79prVhTG"}
              target={"_blank"}
              rel={"noopener noreferrer"}
              data-testid={"contact-gbp-card"}
              className={
                "group flex flex-col justify-between gap-4 bg-[#07112a] p-6 lg:col-span-4"
              }
            >
              <div>
                <svg
                  viewBox={"0 0 24 24"}
                  className={"h-8 w-8"}
                  aria-hidden={"true"}
                >
                  <path
                    fill={"#4285F4"}
                    d={
                      "M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1z"
                    }
                  />
                  <path
                    fill={"#34A853"}
                    d={
                      "M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    }
                  />
                  <path
                    fill={"#FBBC05"}
                    d={
                      "M5.84 14.1c-.22-.66-.35-1.36-.35-2.1s.13-1.44.35-2.1V7.06H2.18A10.97 10.97 0 0 0 1 12c0 1.77.43 3.45 1.18 4.94l3.66-2.84z"
                    }
                  />
                  <path
                    fill={"#EA4335"}
                    d={
                      "M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                    }
                  />
                </svg>
                <p
                  className={
                    "f-serif mt-4 text-xl leading-snug text-[var(--cream)]"
                  }
                >
                  {"Found us on Google? A review means the world to us."}
                </p>
                <p className={"mt-2 text-sm text-mist"}>
                  {
                    "EverNext Media on Google · Rate your experience with our PR team"
                  }
                </p>
              </div>
              <span
                className={
                  "inline-flex items-center gap-2 text-sm font-semibold text-gold"
                }
              >
                {"Leave a review "}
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
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
