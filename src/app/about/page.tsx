import type { Metadata } from "next";
import about from "@/content/about.json";
import { Button } from "@/components/Button";
import { getImage } from "@/lib/content";
import SplitWords from "@/components/SplitWords";
import ParallaxImage from "@/components/ParallaxImage";

export const metadata: Metadata = {
  title: "הסיפור שלנו",
  description: "בולר – פינה חמה בלב יקנעם עילית. דירוג 4.8 מ־174 ביקורות בגוגל.",
};

export default function AboutPage() {
  const img = getImage("terrace");
  return (
    <section className="grid md:grid-cols-2">
      <div className="flex flex-col justify-center px-8 py-16 md:px-16 lg:px-24">
        <p className="enter text-xs font-medium tracking-[0.22em] text-muted">הסיפור שלנו</p>
        <h1 aria-label={about.title} className="mb-6 mt-4 text-4xl font-extralight leading-[1.1] tracking-[0.03em] md:text-6xl">
          <SplitWords text={about.title} base={100} />
        </h1>
        <p className="enter mb-8 max-w-md text-base" style={{ "--d": "600ms" } as React.CSSProperties}>{about.story}</p>
        <p className="enter mb-10 max-w-md text-base" style={{ "--d": "750ms" } as React.CSSProperties}>{about.visitNote}</p>
        <dl className="reveal mb-10 flex flex-wrap gap-10">
          {about.stats.map((s) => (
            <div key={s.label}>
              <dd className="text-4xl font-extralight">{s.value}</dd>
              <dt className="text-[11px] tracking-[0.16em] text-muted font-normal">{s.label}</dt>
            </div>
          ))}
        </dl>
        <div className="reveal">
          <Button href="/visit">איך מגיעים</Button>
        </div>
      </div>
      <div className="relative min-h-[460px] bg-sand md:order-first md:min-h-[640px]">
        <ParallaxImage image={img} priority zoom sizes="(min-width: 768px) 50vw, 100vw" />
      </div>
    </section>
  );
}
