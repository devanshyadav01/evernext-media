export default function PublicationsSection3() {
  return (
    <div className={"mx-auto max-w-7xl px-5 pt-10 sm:px-8"}>
      <p className={"py-24 text-center text-mist"} data-testid={"pubs-empty"}>
        {"No publications match these filters."}
      </p>
      <div
        className={
          "mt-16 rounded-md border border-[var(--line)] bg-[#081430] p-6 sm:p-8"
        }
      >
        <p className={"eyebrow mb-4 flex items-center gap-2"}>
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
            className={"lucide lucide-file-text h-4 w-4"}
            aria-hidden={"true"}
          >
            <path
              d={"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"}
            />
            <path d={"M14 2v4a2 2 0 0 0 2 2h4"} />
            <path d={"M10 9H8"} />
            <path d={"M16 13H8"} />
            <path d={"M16 17H8"} />
          </svg>
          {" Terms & fine print"}
        </p>
        <ul
          className={"grid gap-2 text-sm text-mist sm:grid-cols-2"}
          data-testid={"pubs-terms"}
        >
          <li className={"flex gap-2"}>
            <span className={"text-gold"}>{"·"}</span>
            {"Prices exclude 18% GST."}
          </li>
          <li className={"flex gap-2"}>
            <span className={"text-gold"}>{"·"}</span>
            {"All articles are subject to editorial approval by the publisher."}
          </li>
          <li className={"flex gap-2"}>
            <span className={"text-gold"}>{"·"}</span>
            {"Prices may change without notice and are valid for 30 days."}
          </li>
          <li className={"flex gap-2"}>
            <span className={"text-gold"}>{"·"}</span>
            {"Indexing is not guaranteed."}
          </li>
          <li className={"flex gap-2"}>
            <span className={"text-gold"}>{"·"}</span>
            {"Publishing takes 7–10 working days (up to 14)."}
          </li>
          <li className={"flex gap-2"}>
            <span className={"text-gold"}>{"·"}</span>
            {
              "Content and images are supplied by the client as per publisher guidelines."
            }
          </li>
          <li className={"flex gap-2"}>
            <span className={"text-gold"}>{"·"}</span>
            {"Stories cannot be edited after publishing."}
          </li>
          <li className={"flex gap-2"}>
            <span className={"text-gold"}>{"·"}</span>
            {"These are PR / advertorial articles."}
          </li>
        </ul>
      </div>
    </div>
  );
}
