import site from "@/content/site.json";
import { ExternalButton } from "./Button";
import { whatsappUrl } from "@/lib/links";

export default function ContactButtons({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      <ExternalButton href={whatsappUrl}>שלחו וואטסאפ</ExternalButton>
      <a
        href={`tel:${site.phone.tel}`}
        className="inline-block border border-ink px-7 py-[13px] text-xs font-bold tracking-[0.18em] transition-colors hover:bg-ink hover:text-cream"
      >
        התקשרו · <span dir="ltr" className="inline-block">{site.phone.display}</span>
      </a>
    </div>
  );
}
