"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { SiteImage } from "@/lib/content";

export default function GalleryGrid({ images }: { images: SiteImage[] }) {
  const [index, setIndex] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  const close = useCallback(() => {
    setIndex(null);
    openerRef.current?.focus();
  }, []);
  const step = useCallback(
    (d: 1 | -1) => setIndex((i) => (i === null ? i : (i + d + images.length) % images.length)),
    [images.length],
  );

  useEffect(() => {
    if (index === null) return;
    closeRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") step(1);
      if (e.key === "ArrowRight") step(-1);
      if (e.key === "Tab") {
        const nodes = document.querySelectorAll<HTMLElement>("[data-lightbox] button");
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [index, close, step]);

  const current = index === null ? null : images[index];
  const nav =
    "absolute top-1/2 flex size-12 -translate-y-1/2 items-center justify-center bg-cream/90 text-xl text-ink hover:bg-brand-yellow";

  return (
    <>
      <ul className="mx-auto grid max-w-[1440px] grid-cols-1 gap-5 px-6 sm:grid-cols-2 md:px-16 lg:grid-cols-3">
        {images.map((img, i) => (
          <li key={img.src} className={`reveal-img ${i % 3 === 1 ? "lg:mt-10" : ""}`}>
            <button
              type="button"
              aria-label={`הגדלת תמונה: ${img.alt}`}
              onClick={(e) => {
                openerRef.current = e.currentTarget;
                setIndex(i);
              }}
              className="group relative block aspect-[3/4] w-full overflow-hidden bg-sand"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </button>
          </li>
        ))}
      </ul>
      {current && (
        <div
          data-lightbox
          role="dialog"
          aria-modal="true"
          aria-label="תצוגת תמונה"
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/90 p-4"
          onClick={(e) => e.target === e.currentTarget && close()}
        >
          <div className="relative h-[85vh] w-full max-w-3xl">
            <Image src={current.src} alt={current.alt} fill sizes="(min-width: 768px) 768px, 100vw" className="object-contain" priority />
          </div>
          <button ref={closeRef} type="button" aria-label="סגירה" onClick={close} className="absolute end-4 top-4 flex size-12 items-center justify-center bg-cream/90 text-xl text-ink hover:bg-brand-yellow">
            ✕
          </button>
          <button type="button" aria-label="הקודמת" onClick={() => step(-1)} className={`${nav} end-4 sm:end-8`}>
            →
          </button>
          <button type="button" aria-label="הבאה" onClick={() => step(1)} className={`${nav} start-4 sm:start-8`}>
            ←
          </button>
        </div>
      )}
    </>
  );
}
