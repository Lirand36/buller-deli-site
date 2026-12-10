import Link from "next/link";
import site from "@/content/site.json";
import OpenStatus from "./OpenStatus";
import MobileNav from "./MobileNav";

export default function Header() {
  return (
    <header>
      <div className="bg-ink px-4 py-2.5 text-center text-xs tracking-[0.14em] text-cream font-normal">
        <OpenStatus />
      </div>
      <div className="relative flex items-center justify-center py-5 md:py-6">
        <div className="absolute inset-y-0 start-4 flex items-center md:hidden">
          <MobileNav items={site.nav} />
        </div>
        <Link href="/" className="inline-flex min-h-11 items-center text-4xl font-light tracking-[0.14em]" aria-label="בולר – לעמוד הבית">
          {site.name}
        </Link>
      </div>
      <nav
        aria-label="ניווט ראשי"
        className="hidden justify-center gap-12 border-y border-line text-xs font-medium tracking-[0.22em] md:flex"
      >
        {site.nav.map((item) => (
          <Link key={item.href} href={item.href} className="inline-flex min-h-12 items-center px-2 transition-colors hover:text-muted">
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
