import site from "@/content/site.json";
import hours from "@/content/hours.json";
import OpenStatus from "./OpenStatus";
import { ExternalButton } from "./Button";
import { whatsappUrl } from "@/lib/links";

export default function VisitBand() {
  return (
    <section aria-labelledby="visit-band-title" className="mt-24 bg-ink text-cream">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-10 px-6 py-14 md:px-16">
        <div>
          <p className="text-xs font-normal tracking-[0.22em] text-cream/70">
            {site.address.street} · {site.address.city}
          </p>
          <h2 id="visit-band-title" className="mt-3 text-4xl font-extralight tracking-[0.03em] md:text-5xl">
            נשמח לראות אתכם.
          </h2>
          <p className="mt-4 text-sm font-normal">
            <OpenStatus />
          </p>
        </div>
        <dl className="text-sm font-normal leading-8">
          {hours.display.map((row) => (
            <div key={row.label} className="flex gap-4">
              <dt className="w-28 shrink-0 text-cream/70">{row.label}</dt>
              <dd>
                <span dir="ltr" className="inline-block">{row.value}</span>
              </dd>
            </div>
          ))}
        </dl>
        <div className="flex flex-wrap gap-3">
          <ExternalButton variant="light" href={site.mapsUrl}>
            ניווט למקום
          </ExternalButton>
          <ExternalButton variant="outlineLight" href={whatsappUrl}>
            שלחו וואטסאפ
          </ExternalButton>
        </div>
      </div>
    </section>
  );
}
