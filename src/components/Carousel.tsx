"use client";

import { useRef } from "react";

/** Horizontal scroll-snap carousel. RTL aware: "next" scrolls toward the inline end (left). */
export default function Carousel({ label, children }: { label: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  const go = (dir: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    el.scrollBy({ left: -dir * el.clientWidth * 0.8, behavior: "smooth" });
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") go(1);
    if (e.key === "ArrowRight") go(-1);
  };

  const arrow =
    "flex size-11 items-center justify-center border border-ink text-lg transition-colors hover:bg-ink hover:text-cream";

  return (
    <div role="region" aria-roledescription="קרוסלה" aria-label={label} className="min-w-0">
      <div
        ref={ref}
        tabIndex={0}
        onKeyDown={onKeyDown}
        className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {children}
      </div>
      <div className="mt-4 flex gap-2">
        <button type="button" aria-label="הקודם" onClick={() => go(-1)} className={arrow}>
          →
        </button>
        <button type="button" aria-label="הבא" onClick={() => go(1)} className={arrow}>
          ←
        </button>
      </div>
    </div>
  );
}
