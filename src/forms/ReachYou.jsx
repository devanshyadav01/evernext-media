export default function ReachYou({ fields }) {
  return (
    <div className={"[grid-area:1/1]"}>
      <h1
        className={"f-serif mb-10 text-4xl text-[var(--cream)] sm:text-5xl"}
        data-testid={"gf-step-title"}
      >
        {"How do we reach you?"}
      </h1>
      <div className={"space-y-10"}>
        <div>
          <label
            htmlFor="get-featured-phone"
            className={
              "f-mono text-[11px] uppercase tracking-[0.2em] text-gold"
            }
          >
            {"Phone"}
          </label>
          <div className={"flex items-end gap-4"}>
            <select
              aria-label={"Country code"}
              data-testid={"gf-country-code"}
              className={
                "f-serif border-0 border-b border-[var(--line)] bg-[#07112a] py-4 text-2xl text-[var(--cream)] outline-none focus:border-[var(--gold)] sm:text-3xl"
              }
              defaultValue={fields["country-code"]}
            >
              <option value={"+91"}>{"+91 IN"}</option>
              <option value={"+1"}>{"+1 US/CA"}</option>
              <option value={"+31"}>{"+31 NL"}</option>
              <option value={"+44"}>{"+44 UK"}</option>
              <option value={"+971"}>{"+971 UAE"}</option>
              <option value={"+65"}>{"+65 SG"}</option>
              <option value={"+61"}>{"+61 AU"}</option>
              <option value={"+49"}>{"+49 DE"}</option>
              <option value={"+966"}>{"+966 SA"}</option>
              <option value={"+974"}>{"+974 QA"}</option>
            </select>
            <input
              id="get-featured-phone"
              data-testid={"gf-phone-input"}
              className={
                "w-full border-0 border-b border-[var(--line)] bg-transparent px-0 py-4 text-2xl text-[var(--cream)] placeholder:text-[#8d9ab3] outline-none transition-colors focus:border-[var(--gold)] sm:text-3xl f-serif"
              }
              placeholder={"98765 43210"}
              type={"tel"}
              autoComplete="tel-national"
              required
              defaultValue={fields["phone"] || ""}
            />
          </div>
        </div>
        <label className={"block"}>
          <span
            className={
              "f-mono text-[11px] uppercase tracking-[0.2em] text-gold"
            }
          >
            {"Email"}
          </span>
          <input
            data-testid={"gf-email-input"}
            className={
              "w-full border-0 border-b border-[var(--line)] bg-transparent px-0 py-4 text-2xl text-[var(--cream)] placeholder:text-[#8d9ab3] outline-none transition-colors focus:border-[var(--gold)] sm:text-3xl f-serif"
            }
            placeholder={"you@brand.com"}
            type={"email"}
            autoComplete="email"
            required
            defaultValue={fields["email"] || ""}
          />
        </label>
        <label className={"block"}>
          <span
            className={
              "f-mono text-[11px] uppercase tracking-[0.2em] text-gold"
            }
          >
            {"Message (optional)"}
          </span>
          <textarea
            rows={"2"}
            data-testid={"gf-message-input"}
            className={
              "w-full border-0 border-b border-[var(--line)] bg-transparent px-0 py-4 text-2xl text-[var(--cream)] placeholder:text-[#8d9ab3] outline-none transition-colors focus:border-[var(--gold)] sm:text-3xl f-serif resize-none !text-xl"
            }
            placeholder={"Anything we should know about your story?"}
            defaultValue={fields["message"] || ""}
          ></textarea>
        </label>
        <div
          className={
            "rounded-md border border-[var(--line)] bg-white/[0.03] p-5"
          }
        >
          <p
            className={
              "f-mono text-[10px] uppercase tracking-[0.2em] text-gold"
            }
          >
            {"Optional · helps our AI scan your online presence"}
          </p>
          <div className={"mt-4 grid gap-6 sm:grid-cols-2"}>
            <label className={"block text-sm text-mist capitalize"}>
              {"website"}
              <input
                data-testid={"gf-website-input"}
                className={
                  "mt-1 w-full border-0 border-b border-[var(--line)] bg-transparent px-0 py-2 text-base text-[var(--cream)] outline-none focus:border-[var(--gold)]"
                }
                placeholder={"website.com/you"}
                defaultValue={fields["website"] || ""}
              />
            </label>
            <label className={"block text-sm text-mist capitalize"}>
              {"instagram"}
              <input
                data-testid={"gf-instagram-input"}
                className={
                  "mt-1 w-full border-0 border-b border-[var(--line)] bg-transparent px-0 py-2 text-base text-[var(--cream)] outline-none focus:border-[var(--gold)]"
                }
                placeholder={"instagram.com/you"}
                defaultValue={fields["instagram"] || ""}
              />
            </label>
            <label className={"block text-sm text-mist capitalize"}>
              {"linkedin"}
              <input
                data-testid={"gf-linkedin-input"}
                className={
                  "mt-1 w-full border-0 border-b border-[var(--line)] bg-transparent px-0 py-2 text-base text-[var(--cream)] outline-none focus:border-[var(--gold)]"
                }
                placeholder={"linkedin.com/you"}
                defaultValue={fields["linkedin"] || ""}
              />
            </label>
            <label className={"block text-sm text-mist capitalize"}>
              {"facebook"}
              <input
                data-testid={"gf-facebook-input"}
                className={
                  "mt-1 w-full border-0 border-b border-[var(--line)] bg-transparent px-0 py-2 text-base text-[var(--cream)] outline-none focus:border-[var(--gold)]"
                }
                placeholder={"facebook.com/you"}
                defaultValue={fields["facebook"] || ""}
              />
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}
