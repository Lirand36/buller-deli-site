import site from "@/content/site.json";
import { ExternalButton } from "./Button";

export default function ContactButtons({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      <ExternalButton href={`https://wa.me/${site.whatsapp}`}>וואטסאפ</ExternalButton>
      <a
        href={`tel:${site.phone.tel}`}
        className="inline-block border border-ink px-7 py-[13px] text-xs font-bold tracking-[0.18em] transition-colors hover:bg-ink hover:text-cream"
      >
        <span dir="ltr">{site.phone.display}</span>
      </a>
    </div>
  );
}
