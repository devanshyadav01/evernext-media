import { useEffect, useRef, useState } from "react";
import PublicationsPageHeader from "../sections/PublicationsPageHeader.jsx";
import PubsToolbar from "../sections/PubsToolbar.jsx";
import PublicationsSection3 from "../sections/PublicationsSection3.jsx";

export default function PublicationsPage() {
  const [open, setOpen] = useState(false);
  const dialog = useRef(null);
  useEffect(() => {
    if (open && !dialog.current.open) dialog.current.showModal();
    if (!open && dialog.current.open) dialog.current.close();
  }, [open]);

  return (
    <main data-testid={"page-main"}>
      <div data-testid={"publications-page"} className={"pb-24"}>
        <PublicationsPageHeader />
        <PubsToolbar onPlan={() => setOpen(true)} />
        <PublicationsSection3 />
        <dialog
          ref={dialog}
          onClose={() => setOpen(false)}
          aria-labelledby="plan-title"
          className="fixed inset-y-0 left-auto right-0 m-0 h-full max-h-full w-full max-w-md border-l border-[var(--line)] bg-[#07112a] p-6 text-[var(--cream)] backdrop:bg-black/60 sm:p-8"
        >
          <div className="flex items-center justify-between border-b border-[var(--line)] pb-5">
            <h2 id="plan-title" className="f-serif text-3xl">
              Your media plan
            </h2>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close media plan"
              className="grid h-10 w-10 place-items-center rounded-full border border-[var(--line)]"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
          </div>
          <p className="mt-10 text-center text-mist">
            No publications selected yet.
            <br />
            Add publications to build your plan.
          </p>
        </dialog>
      </div>
    </main>
  );
}
