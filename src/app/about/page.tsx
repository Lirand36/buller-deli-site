import type { Metadata } from "next";
import Image from "next/image";
import about from "@/content/about.json";
import { Button } from "@/components/Button";
import { getImage } from "@/lib/content";

export const metadata: Metadata = {
  title: "הסיפור שלנו",
  description: "בולר – פינה חמה בלב יקנעם עילית. דירוג 4.8 מ־174 ביקורות בגוגל.",
};

export default function AboutPage() {
  const img = getImage("terrace");
  return (
    <section className="grid md:grid-cols-2">
      <div className="flex flex-col justify-center px-8 py-16 md:px-16 lg:px-24">
        <p className="text-xs font-medium tracking-[0.22em] text-muted">הסיפור שלנו</p>
        <h1 className="mb-6 mt-4 text-4xl font-extralight leading-[1.1] tracking-[0.03em] md:text-6xl">{about.title}</h1>
        <p className="mb-8 max-w-md text-base">{about.story}</p>
        <p className="mb-10 max-w-md text-base">{about.visitNote}</p>
        <dl className="mb-10 flex flex-wrap gap-10">
          {about.stats.map((s) => (
            <div key={s.label}>
              <dd className="text-4xl font-extralight">{s.value}</dd>
              <dt className="text-[11px] tracking-[0.16em] text-muted">{s.label}</dt>
            </div>
          ))}
        </dl>
        <div>
          <Button href="/visit">איך מגיעים</Button>
        </div>
      </div>
      <div className="relative min-h-[460px] bg-sand md:order-first md:min-h-[640px]">
        <Image src={img.src} alt={img.alt} fill priority sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
      </div>
    </section>
  );
}
