import { useEffect, useRef } from "react";
import { bindGoldTrail } from "../interactions/goldTrail.js";

export default function FloatingControls() {
  const trail = useRef(null);

  useEffect(() => bindGoldTrail(trail.current), []);

  return (
    <>
      <canvas
        ref={trail}
        aria-hidden={"true"}
        data-testid={"gold-trail"}
        className={"pointer-events-none fixed inset-0 z-[55] h-screen w-screen"}
      />
      <div
        className={
          "fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-[var(--gold)]"
        }
        style={{ opacity: "0" }}
      />
      <a
        href={
          "https://wa.me/918178733092?text=Hi%20EverNext%20Media%2C%20I'd%20like%20to%20get%20my%20brand%20featured."
        }
        target={"_blank"}
        rel={"noopener noreferrer"}
        aria-label={"Chat on WhatsApp"}
        data-testid={"whatsapp-fab"}
        className={
          "fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-[#07112a] shadow-[0_10px_30px_-5px_rgba(37,211,102,0.5)] transition-transform hover:scale-105"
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
          className={"lucide lucide-message-circle h-6 w-6"}
          aria-hidden={"true"}
        >
          <path d={"M7.9 20A9 9 0 1 0 4 16.1L2 22Z"} />
        </svg>
      </a>
    </>
  );
}
