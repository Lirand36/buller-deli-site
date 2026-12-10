import type { Metadata } from "next";
import PageHeading from "@/components/PageHeading";
import SplitWords from "@/components/SplitWords";
import ContactButtons from "@/components/ContactButtons";
import { menuCategories, menuNote } from "@/lib/content";

export const metadata: Metadata = {
  title: "התפריט",
  description: "ארוחות בוקר, כריכים וסנדוויצ׳ים, מאפים מהתנור, קינוחים וקפה – התפריט של בולר ביקנעם עילית.",
};

export default function MenuPage() {
  return (
    <>
      <PageHeading eyebrow="התפריט" title="מה יש אצלנו על הדלפק">
        {menuNote}
      </PageHeading>

      <nav aria-label="קטגוריות התפריט" className="mx-auto flex max-w-[1440px] flex-wrap justify-center gap-x-8 gap-y-2 border-y border-line px-6 py-4 text-xs font-medium tracking-[0.18em] md:px-16">
        {menuCategories.map((c) => (
          <a key={c.id} href={`#${c.id}`} className="transition-colors hover:text-muted">
            {c.title}
          </a>
        ))}
      </nav>

      <div className="mx-auto max-w-[1100px] px-6 md:px-16">
        {menuCategories.map((c) => (
          <section key={c.id} id={c.id} aria-labelledby={`${c.id}-title`} className="scroll-mt-6 border-b border-line py-14">
            <h2 id={`${c.id}-title`} aria-label={c.title} className="mb-8 text-3xl font-extralight tracking-[0.04em] md:text-4xl">
              <SplitWords text={c.title} mode="scroll" />
            </h2>
            <ul className="reveal grid gap-x-16 gap-y-6 md:grid-cols-2">
              {c.items.map((item) => (
                <li key={item.name}>
                  <div className="text-lg font-normal">{item.name}</div>
                  {item.description && <p className="text-sm text-muted">{item.description}</p>}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <div className="mx-auto max-w-[1100px] px-6 pb-4 pt-14 text-center md:px-16">
        <p className="mb-6 text-sm">רוצים לדעת מה יש היום ומה המחיר? שלחו וואטסאפ או התקשרו</p>
        <ContactButtons className="justify-center" />
      </div>
    </>
  );
}
