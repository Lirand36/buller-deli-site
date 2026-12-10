import site from "@/content/site.json";

const text = `פתוחים מ־7:30 · קפה טוב · מאפים מהתנור · כריכים · עוגיות · ${site.address.street}, ${site.address.city} ·`;

/** Decorative yellow ticker. Information is repeated elsewhere, so it is hidden from assistive tech. */
export default function Marquee() {
  const row = Array.from({ length: 4 }, (_, i) => (
    <span key={i} className="px-7">
      {text}
    </span>
  ));
  return (
    <div aria-hidden className="marquee overflow-hidden whitespace-nowrap bg-brand-yellow py-3 text-lg font-medium tracking-[0.08em] text-ink">
      <div className="marquee-track">
        <div className="flex">{row}</div>
        <div className="flex">{row}</div>
      </div>
    </div>
  );
}
