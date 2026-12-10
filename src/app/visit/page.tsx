import type { Metadata } from "next";
import site from "@/content/site.json";
import hours from "@/content/hours.json";
import about from "@/content/about.json";
import PageHeading from "@/components/PageHeading";
import ContactButtons from "@/components/ContactButtons";
import { ExternalButton } from "@/components/Button";

export const metadata: Metadata = {
  title: "ביקור",
  description: `${site.address.street}, ${site.address.city}. שעות פתיחה, טלפון, וואטסאפ וניווט.`,
};

const label = "mb-3 text-[11px] font-bold tracking-[0.2em]";

export default function VisitPage() {
  return (
    <>
      <PageHeading eyebrow="ביקור" title="נשמח לראות אתכם.">
        {site.address.street}, {site.address.city}. {about.visitNote}
      </PageHeading>

      <div className="mx-auto grid max-w-[1100px] gap-12 px-6 py-12 md:grid-cols-3 md:px-16">
        <section className="reveal">
          <h2 className={label}>כתובת</h2>
          <p className="mb-5 text-lg">
            {site.address.street},
            <br />
            {site.address.city}
          </p>
          <ExternalButton href={site.mapsUrl}>ניווט למקום</ExternalButton>
        </section>
        <section className="reveal">
          <h2 className={label}>שעות פתיחה</h2>
          <dl className="space-y-1 text-lg">
            {hours.display.map((row) => (
              <div key={row.label} className="flex gap-4">
                <dt className="w-28 shrink-0">{row.label}</dt>
                <dd><span dir="ltr" className="inline-block">{row.value}</span></dd>
              </div>
            ))}
          </dl>
        </section>
        <section className="reveal">
          <h2 className={label}>צרו קשר</h2>
          <p className="mb-5 text-lg">
            <a href={`tel:${site.phone.tel}`} dir="ltr" className="inline-block">
              {site.phone.display}
            </a>
            <br />
            <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="underline">
              <span dir="ltr" className="inline-block">@{site.instagram.handle}</span>
            </a>
          </p>
          <ContactButtons />
        </section>
      </div>
    </>
  );
}
