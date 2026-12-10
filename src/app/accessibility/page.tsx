import type { Metadata } from "next";
import site from "@/content/site.json";
import PageHeading from "@/components/PageHeading";

export const metadata: Metadata = {
  title: "הצהרת נגישות",
  description: "הצהרת הנגישות של אתר בולר.",
};

export default function AccessibilityPage() {
  return (
    <>
      <PageHeading title="הצהרת נגישות" />
      <div className="mx-auto max-w-2xl space-y-5 px-6 pb-8 text-base md:px-0">
        <p>
          אנו מעוניינים שכל אדם יוכל להשתמש באתר {site.name} בנוחות ובעצמאות, ופועלים להתאים אותו להנחיות
          WCAG 2.1 ברמה AA ולתקן הישראלי ת״י 5568.
        </p>
        <p>
          באתר נעשו, בין היתר, התאמות אלה: ניווט מלא במקלדת, מבנה כותרות ברור, טקסטים חלופיים לתמונות, ניגודיות צבעים
          מספקת, וכיבוד ההעדפה להפחתת תנועה במכשיר.
        </p>
        <p>
          ייתכן שעדיין נותרו חלקים באתר שאינם נגישים במלואם. אם נתקלתם בקושי, או אם יש לכם הצעה לשיפור, נשמח שתפנו אלינו
          ונטפל בכך בהקדם:
        </p>
        <p>
          טלפון:{" "}
          <a href={`tel:${site.phone.tel}`} dir="ltr" className="inline-block underline">
            {site.phone.display}
          </a>
          <br />
          וואטסאפ:{" "}
          <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer" className="underline">
            שליחת הודעה
          </a>
        </p>
      </div>
    </>
  );
}
