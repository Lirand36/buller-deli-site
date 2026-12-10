import site from "@/content/site.json";
import { AnchorButton, ExternalButton, type ButtonVariant } from "./Button";
import { whatsappUrl } from "@/lib/links";

export default function ContactButtons({
  className = "",
  tone = "dark",
}: {
  className?: string;
  tone?: "dark" | "onDark";
}) {
  const primary: ButtonVariant = tone === "onDark" ? "light" : "dark";
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      <ExternalButton variant={primary} href={whatsappUrl}>
        שלחו וואטסאפ
      </ExternalButton>
      <AnchorButton variant={tone === "onDark" ? "outlineLight" : "outline"} href={`tel:${site.phone.tel}`}>
        התקשרו · <span dir="ltr" className="inline-block">{site.phone.display}</span>
      </AnchorButton>
    </div>
  );
}
