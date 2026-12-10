"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Small decorative espresso machine, bottom-left. As the page scrolls, two thin streams pour
 * into the glass and the espresso (with a crema layer) rises with scroll progress.
 *
 * - Scroll updates write SVG attributes straight through refs (rAF-throttled, passive listener),
 *   so scrolling never re-renders React.
 * - Purely decorative: hidden from assistive tech, not focusable, hidden on small screens.
 * - Hover / tap puffs a little steam (skipped for prefers-reduced-motion).
 */

const POUR_START = 0.04;
const POUR_END = 0.92;
const CUP_BOTTOM_Y = 166;
const MAX_LIQUID_HEIGHT = 46;
const STREAM_FROM_Y = 75;
const STREAM_MIN_END_Y = 114;

export default function ScrollEspressoWidget() {
  const liquidRef = useRef<SVGRectElement>(null);
  const cremaRef = useRef<SVGEllipseElement>(null);
  const streamsRef = useRef<SVGGElement>(null);
  const streamARef = useRef<SVGLineElement>(null);
  const streamBRef = useRef<SVGLineElement>(null);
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
      const streamEnd = pouring ? Math.max(STREAM_MIN_END_Y, top + 2) : STREAM_FROM_Y;

      liquidRef.current?.setAttribute("y", String(top));
      liquidRef.current?.setAttribute("height", String(height + 8));
      cremaRef.current?.setAttribute("cy", String(top));
      cremaRef.current?.setAttribute("opacity", fill > 0.03 ? "1" : "0");
      streamARef.current?.setAttribute("y2", String(streamEnd));
      streamBRef.current?.setAttribute("y2", String(streamEnd));
      if (streamsRef.current) streamsRef.current.style.opacity = pouring ? "0.96" : "0";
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
      className={`group fixed bottom-5 left-5 z-30 hidden size-[116px] select-none overflow-hidden rounded-2xl border border-[#E5DEC9]/80 bg-[#231811] shadow-[0_10px_28px_rgba(32,22,14,0.16)] transition-transform duration-300 hover:-translate-y-0.5 sm:block`}
    >
      <svg viewBox="0 0 200 200" className="h-full w-full" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="espw-copper" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#9C5A34" />
            <stop offset="45%" stopColor="#B86F43" />
            <stop offset="80%" stopColor="#7A4122" />
            <stop offset="100%" stopColor="#4F2814" />
          </linearGradient>
          <linearGradient id="espw-brass" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#7C5A2B" />
            <stop offset="35%" stopColor="#C89E5D" />
            <stop offset="65%" stopColor="#9E763B" />
            <stop offset="100%" stopColor="#5C401C" />
          </linearGradient>
          <linearGradient id="espw-chrome" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#5A5550" />
            <stop offset="28%" stopColor="#EAE5DF" />
            <stop offset="52%" stopColor="#8E8780" />
            <stop offset="78%" stopColor="#F5F2EE" />
            <stop offset="100%" stopColor="#46413C" />
          </linearGradient>
          <linearGradient id="espw-tray" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#D6D0C8" />
            <stop offset="50%" stopColor="#9E978E" />
            <stop offset="100%" stopColor="#5E5852" />
          </linearGradient>
          <clipPath id="espw-cavity">
            <path d="M76 112 H126 L121 163 C120.5 166 117.5 168 113 168 H89 C84.5 168 81.5 166 81 163 L76 112 Z" />
          </clipPath>
          <linearGradient id="espw-liquid" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4E2A14" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#1B0C05" stopOpacity="0.98" />
          </linearGradient>
          <linearGradient id="espw-crema" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#A6682E" />
            <stop offset="50%" stopColor="#D89856" />
            <stop offset="100%" stopColor="#965B25" />
          </linearGradient>
          <linearGradient id="espw-glass" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.34" />
            <stop offset="30%" stopColor="#FFFFFF" stopOpacity="0.06" />
            <stop offset="80%" stopColor="#FFFFFF" stopOpacity="0.04" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.24" />
          </linearGradient>
        </defs>

        {/* Machine body */}
        <rect x="0" y="0" width="200" height="162" fill="url(#espw-copper)" />
        <rect x="0" y="0" width="32" height="162" fill="#1C0E07" fillOpacity="0.35" />
        <line x1="34" y1="0" x2="34" y2="162" stroke="#2D160B" strokeWidth="2" />
        <path d="M28 0 V24 C28 34 38 38 38 48 V64" stroke="url(#espw-chrome)" strokeWidth="5.5" strokeLinecap="round" />
        <rect x="34" y="62" width="8" height="11" rx="2" fill="url(#espw-chrome)" />

        {/* Drip tray */}
        <rect x="0" y="158" width="200" height="42" fill="url(#espw-tray)" />
        <line x1="0" y1="158" x2="200" y2="158" stroke="#F4EFE8" strokeWidth="1.5" />
        <line x1="20" y1="168" x2="180" y2="168" stroke="#47423D" strokeWidth="2" />
        <line x1="14" y1="176" x2="186" y2="176" stroke="#47423D" strokeWidth="2.2" />
        <line x1="8" y1="185" x2="192" y2="185" stroke="#47423D" strokeWidth="2.5" />

        {/* Group head, portafilter, spouts, handle */}
        <rect x="64" y="0" width="74" height="32" rx="3" fill="url(#espw-brass)" />
        <line x1="64" y1="32" x2="138" y2="32" stroke="#3B2810" strokeWidth="2" />
        <path d="M72 32 H130 L125 52 C124 56 118 58 112 58 H90 C84 58 78 56 77 52 L72 32 Z" fill="url(#espw-chrome)" />
        <path d="M93 58 C93 66 89 70 89 75 M109 58 C109 66 113 70 113 75" stroke="url(#espw-chrome)" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M126 42 L196 54" stroke="#1B1918" strokeWidth="13" strokeLinecap="round" />
        <path d="M128 39 L194 50" stroke="#4A4542" strokeWidth="2.5" strokeLinecap="round" />

        {/* Steam: shows on hover/tap */}
        <g
         
          style={{ opacity: steamBurst ? 0.75 : 0, transition: "opacity 600ms ease" }}
        >
          <path d="M93 106 C90 99, 96 93, 93 86" stroke="#F5EFE6" strokeOpacity="0.6" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M108 104 C111 97, 105 91, 108 84" stroke="#F5EFE6" strokeOpacity="0.6" strokeWidth="1.5" strokeLinecap="round" />
        </g>

        {/* Two espresso streams (driven by scroll) */}
        <g ref={streamsRef} style={{ opacity: 0, transition: "opacity 180ms ease-out" }}>
          <line ref={streamARef} x1="90" y1="75" x2="91" y2="75" stroke="#C98849" strokeWidth="2.3" strokeLinecap="round" />
          <line ref={streamBRef} x1="112" y1="75" x2="111" y2="75" stroke="#C98849" strokeWidth="2.3" strokeLinecap="round" />
        </g>

        {/* Liquid + crema, clipped to the glass cavity */}
        <g clipPath="url(#espw-cavity)">
          <rect ref={liquidRef} x="72" y={CUP_BOTTOM_Y} width="58" height="8" fill="url(#espw-liquid)" />
          <ellipse ref={cremaRef} cx="101" cy={CUP_BOTTOM_Y} rx="24" ry="3.4" fill="url(#espw-crema)" opacity="0" />
        </g>

        {/* Glass cup on top: body, rim, base, handle, highlight */}
        <path d="M75 110 H127 L122 164 C121.5 167.5 118 170 113 170 H89 C84 170 80.5 167.5 80 164 L75 110 Z" fill="url(#espw-glass)" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="1.4" />
        <ellipse cx="101" cy="110" rx="26" ry="3.2" stroke="#FFFFFF" strokeOpacity="0.65" strokeWidth="1.3" />
        <path d="M81 163 H121 L119 169 C118.5 170.5 116 171.5 113 171.5 H89 C86 171.5 83.5 170.5 83 169 L81 163 Z" fill="#FFFFFF" fillOpacity="0.28" />
        <path d="M126 119 C139 119, 139 151, 123 151" stroke="#FFFFFF" strokeOpacity="0.6" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M81 116 L85 161" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    </div>
  );
}
