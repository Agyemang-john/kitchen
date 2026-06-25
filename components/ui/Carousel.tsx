"use client";

import { useRef, type ReactNode } from "react";

/** Horizontally scrollable row with snap + desktop arrow buttons.
 *  Wrap each child in `shrink-0` width (see CarouselItem). */
export default function Carousel({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  const nudge = (dir: number) => {
    const el = ref.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: "smooth" });
  };

  return (
    <div className="group relative">
      <Arrow side="left" onClick={() => nudge(-1)} />
      <div
        ref={ref}
        className="flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {children}
      </div>
      <Arrow side="right" onClick={() => nudge(1)} />
    </div>
  );
}

/** Fixed-width snap item wrapper for cards placed inside a Carousel. */
export function CarouselItem({ children }: { children: ReactNode }) {
  return <div className="w-40 shrink-0 snap-start sm:w-48 lg:w-52">{children}</div>;
}

function Arrow({ side, onClick }: { side: "left" | "right"; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-label={side === "left" ? "Scroll left" : "Scroll right"}
      onClick={onClick}
      className={`absolute top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-wm-line bg-white text-wm-blue shadow-md transition hover:bg-wm-sky/40 md:flex ${
        side === "left" ? "left-0 -translate-x-1/2" : "right-0 translate-x-1/2"
      }`}
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
        {side === "left" ? (
          <path d="M15 6l-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" />
        ) : (
          <path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
        )}
      </svg>
    </button>
  );
}
