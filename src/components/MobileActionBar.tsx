import site from "@/content/site.json";
import { whatsappUrl } from "@/lib/links";

const item =
  "flex min-h-14 flex-1 items-center justify-center text-xs font-bold tracking-[0.16em] text-cream transition-colors active:bg-brand-yellow active:text-ink";

/** Persistent quick actions on small screens: directions, WhatsApp, call. */
export default function MobileActionBar() {
  return (
    <nav
      aria-label="פעולות מהירות"
      className="fixed inset-x-0 bottom-0 z-30 flex divide-x divide-x-reverse divide-cream/20 border-t border-cream/20 bg-ink pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className={item}>
        ניווט
      </a>
      <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className={item}>
        וואטסאפ
      </a>
      <a href={`tel:${site.phone.tel}`} className={item}>
        חיוג
      </a>
    </nav>
  );
}
