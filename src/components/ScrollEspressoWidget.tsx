"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A small espresso machine head and glass cup floating in the corner of the page, with no frame
 * or backdrop. As the page scrolls, two thin streams pour into the glass and the espresso
 * (with a crema layer) rises with scroll progress.
 *
 * - Scroll updates write SVG attributes straight through refs (rAF-throttled, passive listener),
 *   so scrolling never re-renders React.
 * - Purely decorative: hidden from assistive tech, not focusable, on phones it sits above the bottom action bar and ignores touches.
 * - Hover / tap puffs a little steam (skipped for prefers-reduced-motion).
 */

const POUR_START = 0.04;
const POUR_END = 0.92;
const CUP_BOTTOM_Y = 138;
const MAX_LIQUID_HEIGHT = 40;
const STREAM_FROM_Y = 60;
const STREAM_MIN_END_Y = 94;

export default function ScrollEspressoWidget() {
  const liquidRef = useRef<SVGRectElement>(null);
  const cremaRef = useRef<SVGEllipseElement>(null);
  const streamsRef = useRef<SVGGElement>(null);
  const steamTimer = useRef<number | undefined>(undefined);
  const [steamBurst, setSteamBurst] = useState(false);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      const pouring = progress > POUR_START && progress < POUR_END;
      const fill = Math.min(1, Math.max(0, (progress - POUR_START) / (POUR_END - POUR_START)));
      const height = fill * MAX_LIQUID_HEIGHT;
      const top = CUP_BOTTOM_Y - height;
      const streamEnd = pouring ? Math.max(STREAM_MIN_END_Y, top + 1) : STREAM_FROM_Y;

      liquidRef.current?.setAttribute("y", String(top));
      liquidRef.current?.setAttribute("height", String(height + 8));
      cremaRef.current?.setAttribute("cy", String(top));
      cremaRef.current?.setAttribute("opacity", fill > 0.03 ? "1" : "0");
      const streams = streamsRef.current;
      if (streams) {
        streams.style.opacity = pouring ? "1" : "0";
        streams.querySelectorAll("line").forEach((l) => l.setAttribute("y2", String(streamEnd)));
      }
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
      window.clearTimeout(steamTimer.current);
    };
  }, []);

  const puff = () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setSteamBurst(true);
    window.clearTimeout(steamTimer.current);
    steamTimer.current = window.setTimeout(() => setSteamBurst(false), 1100);
  };

  return (
    <div
      aria-hidden="true"
      onPointerEnter={puff}
      onClick={puff}
      className="pointer-events-none fixed bottom-[calc(4rem+env(safe-area-inset-bottom))] left-2 z-30 w-[72px] select-none transition-transform duration-300 sm:pointer-events-auto sm:bottom-4 sm:left-4 sm:w-[112px] sm:hover:-translate-y-0.5"
    >
      <svg
        viewBox="0 0 120 150"
        className="block h-auto w-full overflow-visible"
        style={{ filter: "drop-shadow(0 6px 8px rgba(43,39,35,0.28))" }}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="espw-brass" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#6E4E22" />
            <stop offset="22%" stopColor="#D3AA66" />
            <stop offset="45%" stopColor="#F0D49A" />
            <stop offset="70%" stopColor="#A57C3C" />
            <stop offset="100%" stopColor="#583C17" />
          </linearGradient>
          <linearGradient id="espw-chrome" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#5A5550" />
            <stop offset="22%" stopColor="#EFEAE4" />
            <stop offset="48%" stopColor="#9A938B" />
            <stop offset="75%" stopColor="#FAF8F5" />
            <stop offset="100%" stopColor="#4A4540" />
          </linearGradient>
          <linearGradient id="espw-handle" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#5A5450" />
            <stop offset="45%" stopColor="#262220" />
            <stop offset="100%" stopColor="#141211" />
          </linearGradient>
          <clipPath id="espw-cavity">
            <path d="M38 93 H82 L77 135 C76.7 137.5 75 139 72 139 H48 C45 139 43.3 137.5 43 135 Z" />
          </clipPath>
          <linearGradient id="espw-liquid" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4E2A14" />
            <stop offset="100%" stopColor="#1B0C05" />
          </linearGradient>
          <linearGradient id="espw-crema" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#A6682E" />
            <stop offset="50%" stopColor="#DDA05C" />
            <stop offset="100%" stopColor="#965B25" />
          </linearGradient>
          <linearGradient id="espw-glass" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.42" />
            <stop offset="28%" stopColor="#FFFFFF" stopOpacity="0.12" />
            <stop offset="80%" stopColor="#FFFFFF" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.34" />
          </linearGradient>
        </defs>

        {/* Group head: brass cylinder + chrome collar */}
        <rect x="26" y="1" width="68" height="23" rx="6" fill="url(#espw-brass)" />
        <rect x="30" y="2" width="60" height="2.4" rx="1.2" fill="#FFF3D6" fillOpacity="0.55" />
        <rect x="31" y="22" width="58" height="6" rx="2" fill="url(#espw-chrome)" />
        <line x1="31" y1="28" x2="89" y2="28" stroke="#2B2723" strokeOpacity="0.55" strokeWidth="1" />

        {/* Portafilter: basket, rim, spout block, two spouts, handle */}
        <path d="M33 28 H87 L82 46 C81.4 49 78 50.5 74 50.5 H46 C42 50.5 38.6 49 38 46 Z" fill="url(#espw-chrome)" />
        <path d="M33 28 H87" stroke="#FFFFFF" strokeOpacity="0.7" strokeWidth="1" />
        <path d="M40 38 H80" stroke="#2B2723" strokeOpacity="0.18" strokeWidth="1" />
        <rect x="46" y="49" width="28" height="6" rx="2.5" fill="url(#espw-chrome)" />
        <path d="M52 54 V59 M68 54 V59" stroke="url(#espw-chrome)" strokeWidth="4.2" strokeLinecap="round" />
        <path d="M84 34 L117 43" stroke="url(#espw-handle)" strokeWidth="9" strokeLinecap="round" />
        <path d="M86 31.4 L115 39.5" stroke="#8B847E" strokeOpacity="0.7" strokeWidth="1.6" strokeLinecap="round" />

        {/* Steam: shows on hover / tap */}
        <g style={{ opacity: steamBurst ? 0.8 : 0, transition: "opacity 600ms ease" }}>
          <path d="M44 88 C41 80, 47 74, 44 66" stroke="#FFFFFF" strokeOpacity="0.85" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M76 86 C79 78, 73 72, 76 64" stroke="#FFFFFF" strokeOpacity="0.85" strokeWidth="1.6" strokeLinecap="round" />
        </g>

        {/* Two espresso streams (driven by scroll) */}
        <g ref={streamsRef} style={{ opacity: 0, transition: "opacity 180ms ease-out" }}>
          <line x1="52" y1="59" x2="52" y2="60" stroke="#5A2F14" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="68" y1="59" x2="68" y2="60" stroke="#5A2F14" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="52" y1="59" x2="52" y2="60" stroke="#E0A862" strokeWidth="1" strokeLinecap="round" />
          <line x1="68" y1="59" x2="68" y2="60" stroke="#E0A862" strokeWidth="1" strokeLinecap="round" />
        </g>

        {/* Liquid + crema, clipped to the glass cavity */}
        <g clipPath="url(#espw-cavity)">
          <rect ref={liquidRef} x="34" y={CUP_BOTTOM_Y} width="52" height="8" fill="url(#espw-liquid)" />
          <ellipse ref={cremaRef} cx="60" cy={CUP_BOTTOM_Y} rx="22" ry="3" fill="url(#espw-crema)" opacity="0" />
        </g>

        {/* Glass cup: body, thick base, rim, handle, highlights. Dark hairline keeps the glass
            readable on the cream page; white keeps it looking like glass. */}
        <path d="M36 92 H84 L79 136 C78.6 139.5 76.5 141 73 141 H47 C43.5 141 41.4 139.5 41 136 Z" fill="url(#espw-glass)" stroke="#3A2C22" strokeOpacity="0.42" strokeWidth="1" />
        <path d="M37 92.6 L41.6 135.5" stroke="#FFFFFF" strokeOpacity="0.9" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M43 134 H77 L76 138 C75.7 139.6 74.5 140 73 140 H47 C45.5 140 44.3 139.6 44 138 Z" fill="#FFFFFF" fillOpacity="0.38" />
        <ellipse cx="60" cy="92" rx="24" ry="3" stroke="#3A2C22" strokeOpacity="0.4" strokeWidth="1" />
        <ellipse cx="60" cy="92" rx="22.6" ry="2.2" stroke="#FFFFFF" strokeOpacity="0.8" strokeWidth="0.8" />
        <path d="M83 100 C97 100 97 127 79 128" stroke="#3A2C22" strokeOpacity="0.38" strokeWidth="3.8" strokeLinecap="round" />
        <path d="M83 100 C97 100 97 127 79 128" stroke="#FFFFFF" strokeOpacity="0.7" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    </div>
  );
}
