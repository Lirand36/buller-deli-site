import type { Metadata, Viewport } from "next";
import { Heebo } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileActionBar from "@/components/MobileActionBar";
import ScrollEspressoWidget from "@/components/ScrollEspressoWidget";
import site from "@/content/site.json";

const heebo = Heebo({
  variable: "--font-heebo",
  subsets: ["hebrew", "latin"],
  weight: ["200", "300", "400", "500", "700"],
  display: "swap",
});

export const viewport: Viewport = { viewportFit: "cover" };

const indexable = process.env.NEXT_PUBLIC_INDEXABLE === "true";

export const metadata: Metadata = {
  metadataBase: process.env.NEXT_PUBLIC_SITE_URL
    ? new URL(process.env.NEXT_PUBLIC_SITE_URL)
    : undefined,
  title: {
    default: "בולר – בית קפה ומאפייה ביקנעם עילית | ארוחות בוקר, כריכים וקפה",
    template: `%s · בולר`,
  },
  description: `ארוחות בוקר, כריכים, מאפים, עוגיות וקפה איכותי בפינה נעימה ב${site.address.city}. ${site.address.street}, פתוחים מ־7:30.`,
  robots: indexable ? { index: true, follow: true } : { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="he" dir="rtl" className={`${heebo.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col pb-14 md:pb-0">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-cream"
        >
          דלגו לתוכן
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <MobileActionBar />
        <ScrollEspressoWidget />
      </body>
    </html>
  );
}
