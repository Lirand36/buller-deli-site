import Image from "next/image";
import type { CSSProperties } from "react";
import Link from "next/link";
import site from "@/content/site.json";
import about from "@/content/about.json";
import Marquee from "@/components/Marquee";
import Carousel from "@/components/Carousel";
import CategoryCard from "@/components/CategoryCard";
import { Button } from "@/components/Button";
import VisitBand from "@/components/VisitBand";
import SplitWords from "@/components/SplitWords";
import ParallaxImage from "@/components/ParallaxImage";
import { getImage, menuCategories, menuNote } from "@/lib/content";

export default function Home() {
  const hero = getImage("interior");
  const terrace = getImage("terrace");
  const strip = ["sandwich", "table", "interior"].map(getImage);

  return (
    <>
      <section className="grid min-h-[540px] md:grid-cols-2">
        <div className="flex flex-col justify-center bg-sand px-8 py-14 md:px-16 lg:px-24">
          <span aria-hidden className="enter mb-6 block h-1 w-12 bg-brand-yellow" />
          <p className="enter text-xs font-medium tracking-[0.22em] text-muted">
            {site.address.street} · {site.address.city}
          </p>
          <h1 aria-label={site.headline} className="mb-5 mt-5 text-5xl font-extralight leading-[1.05] tracking-[0.03em] md:text-7xl">
            <SplitWords text={site.headline} base={200} />
          </h1>
          <p className="enter mb-8 max-w-sm text-base" style={{ "--d": "800ms" } as CSSProperties}>
            מ־7:30 בבוקר: ארוחות בוקר, כריכים, מאפים, עוגיות וקפה טוב, בפינה נעימה ביקנעם עילית.
          </p>
          <div className="enter" style={{ "--d": "950ms" } as CSSProperties}>
            <div className="flex flex-wrap gap-3">
              <Button href="/menu">מה אוכלים?</Button>
              <Button variant="outline" href="/visit">
                איך מגיעים
              </Button>
            </div>
          </div>
        </div>
        <div className="relative min-h-[420px] md:min-h-0">
          <ParallaxImage image={hero} priority zoom sizes="(min-width: 768px) 50vw, 100vw" />
        </div>
      </section>

      <Marquee />

      <section aria-labelledby="menu-heading" className="mx-auto flex max-w-[1440px] flex-wrap items-start gap-12 px-6 pb-10 pt-20 md:px-16 md:pt-24">
        <div className="w-full shrink-0 lg:w-60">
          <h2 id="menu-heading" aria-label="מה יש אצלנו על הדלפק" className="mb-4 text-4xl font-extralight leading-tight tracking-[0.04em]">
            <SplitWords text="מה יש אצלנו על הדלפק" mode="scroll" />
          </h2>
          <div className="reveal">
            <p className="mb-7 text-sm text-muted">{menuNote}</p>
            <Button href="/menu">לכל התפריט</Button>
          </div>
        </div>
        <div className="min-w-0 flex-1 basis-full lg:basis-0">
          <Carousel label="קטגוריות התפריט">
            {menuCategories.map((c) => (
              <CategoryCard key={c.id} category={c} />
            ))}
          </Carousel>
        </div>
      </section>

      <section className="mt-16 grid bg-sand md:grid-cols-2">
        <div className="flex flex-col justify-center px-8 py-16 md:px-16 lg:px-24">
          <h2 aria-label={about.title} className="mb-5 text-4xl font-extralight leading-[1.1] tracking-[0.03em] md:text-5xl">
            <SplitWords text={about.title} mode="scroll" />
          </h2>
          <p className="reveal mb-8 max-w-md text-base">{about.story}</p>
          <dl className="reveal mb-8 flex gap-10">
            {about.stats.slice(0, 2).map((s) => (
              <div key={s.label}>
                <dd className="text-4xl font-extralight">{s.value}</dd>
                <dt className="text-[11px] tracking-[0.16em] text-muted font-normal">{s.label}</dt>
              </div>
            ))}
          </dl>
          <div className="reveal">
            <Button href="/about">הסיפור שלנו</Button>
          </div>
        </div>
        <div className="relative min-h-[420px] md:order-first md:min-h-[520px]">
          <ParallaxImage image={terrace} sizes="(min-width: 768px) 50vw, 100vw" />
        </div>
      </section>

      <section aria-labelledby="gallery-heading" className="mx-auto max-w-[1440px] px-6 pt-20 md:px-16 md:pt-24">
        <div className="mb-7 flex items-end justify-between gap-4">
          <h2 id="gallery-heading" aria-label="רגעים מבולר" className="text-4xl font-extralight tracking-[0.04em]">
            <SplitWords text="רגעים מבולר" mode="scroll" />
          </h2>
          <Link href="/gallery" className="inline-flex min-h-11 items-center text-xs font-bold tracking-[0.18em] underline">
            לכל התמונות
          </Link>
        </div>
        <ul className="grid gap-5 sm:grid-cols-3">
          {strip.map((img, i) => (
            <li key={img.src} className={`reveal-img relative aspect-[3/4] overflow-hidden rounded-[var(--radius-soft)] bg-sand ${i === 1 ? "sm:mt-10" : ""}`}>
              <Image src={img.src} alt={img.alt} fill sizes="(min-width: 640px) 33vw, 100vw" className="object-cover" />
            </li>
          ))}
        </ul>
      </section>

      <VisitBand />
    </>
  );
}
