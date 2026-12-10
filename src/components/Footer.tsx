import Link from "next/link";
import site from "@/content/site.json";
import hours from "@/content/hours.json";
import { whatsappUrl } from "@/lib/links";

const label = "text-[11px] font-bold tracking-[0.2em]";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-line">
      <div className="mx-auto flex max-w-[1440px] flex-wrap justify-between gap-12 px-6 pb-10 pt-14 md:px-16">
        <div className="min-w-52 flex-1">
          <div className="text-3xl font-light tracking-[0.14em]">{site.name}</div>
          <div className="mt-2.5 text-xs tracking-[0.14em] text-muted font-normal">{site.tagline}</div>
        </div>
        <div className="min-w-48 flex-1 text-[13px] leading-8 tracking-wide font-normal">
          <div className={label}>כתובת</div>
          {site.address.street}, {site.address.city}
          <br />
          <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center underline">
            ניווט
          </a>
        </div>
        <div className="min-w-48 flex-1 text-[13px] leading-8 tracking-wide font-normal">
          <div className={label}>שעות</div>
          {hours.display.map((row) => (
            <div key={row.label}>
              {row.label} <span dir="ltr" className="inline-block">{row.value}</span>
            </div>
          ))}
        </div>
        <div className="min-w-48 flex-1 text-[13px] leading-8 tracking-wide font-normal">
          <div className={label}>צרו קשר</div>
          <a href={`tel:${site.phone.tel}`} dir="ltr" className="inline-flex min-h-11 items-center">
            {site.phone.display}
          </a>
          <br />
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center underline">
            וואטסאפ
          </a>
          {" · "}
          <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center underline">
            <span dir="ltr" className="inline-block">@{site.instagram.handle}</span>
          </a>
        </div>
      </div>
      <div className="mx-auto flex max-w-[1440px] flex-wrap justify-between gap-2 px-6 pb-7 text-[11px] tracking-[0.12em] text-muted md:px-16 font-normal">
        <span>© {site.copyrightYear} {site.name}</span>
        <Link href="/accessibility" className="inline-flex min-h-11 items-center underline">
          הצהרת נגישות
        </Link>
      </div>
    </footer>
  );
}
