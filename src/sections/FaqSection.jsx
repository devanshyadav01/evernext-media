import { useState } from "react";

const questions = [
  [
    "How long does it take for a story to get published?",
    "Timelines depend on the publication and the type of story. Most digital features go live within a few days to a few weeks after you approve the draft. We'll share an expected timeline before we start.",
  ],
  [
    "Which publications will my brand be featured in?",
    "We match your story to publications that suit your audience and goals: national news portals, business and startup media, lifestyle magazines, and regional or industry publications. We share the options before pitching.",
  ],
  [
    "Can I review the story before it's published?",
    "Yes. You review and approve the draft and the key facts before it goes out. Final editorial decisions sit with each publication, but we make sure your story is accurate and on-brand.",
  ],
  [
    "What do you need from me to get started?",
    "A short discovery call, your brand details, a few good photos, and any milestones or numbers you're proud of. We take care of the writing and pitching.",
  ],
  [
    "Will media features help my Google search presence?",
    "Published articles are indexed by search engines and often appear when people search your brand or name. We also add coverage to your Google Business Profile and socials.",
  ],
  [
    "Do you only do PR?",
    "PR leads what we do, and as your 360° marketing partner we cover seven pillars: PR, Google Business Profile management, digital marketing, influencer & UGC, ATL & BTL, retail marketing and events.",
  ],
];

export default function FaqSection() {
  const [active, setActive] = useState(null);

  return (
    <section
      id="faq"
      data-testid="faq-section"
      className="mx-auto max-w-7xl px-5 pb-24 sm:px-8 md:pb-36"
    >
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="eyebrow mb-5">FAQ</p>
          <h2 className="f-serif text-3xl text-[var(--cream)] sm:text-4xl">
            Questions founders ask us before their first feature.
          </h2>
        </div>
        <div className="border-t border-[var(--line)] lg:col-span-7 lg:col-start-6">
          {questions.map(([question, answer], index) => (
            <div key={question} className="border-b border-[var(--line)]">
              <h3 className="flex">
                <button
                  type="button"
                  id={`question-${index}`}
                  aria-expanded={active === index}
                  aria-controls={`answer-${index}`}
                  data-testid={`faq-trigger-${index}`}
                  onClick={() => setActive(active === index ? null : index)}
                  className="flex flex-1 items-center justify-between font-medium transition-all f-serif py-6 text-left text-lg text-[var(--cream)] hover:text-gold sm:text-xl"
                >
                  {question}
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200"
                    aria-hidden="true"
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </button>
              </h3>
              <div
                id={`answer-${index}`}
                role="region"
                aria-labelledby={`question-${index}`}
                hidden={active !== index}
                className="faq-answer"
              >
                {answer}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
