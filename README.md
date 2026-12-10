# בולר – אתר

אתר מאפיית בולר (הגיא 8, יקנעם עילית). Next.js (App Router) + TypeScript + Tailwind, פריסה ב־Vercel.
האפיון המלא: [SPEC.md](./SPEC.md).

## הרצה

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # בנייה לפרודקשן
npm run lint
```

## תוכן

התוכן נערך כקבצים ב־`src/content/`:

- `site.json` – שם, כתובת, טלפון, קישורים, דירוג, ניווט
- `hours.json` – שעות פתיחה (משמש גם לתג "פתוח עכשיו")
- `menu.json` – קטגוריות ופריטי התפריט
- `about.json` – סיפור, נתונים והערת ביקור
- `images.json` ו־`gallery.json` – מאגר התמונות (קבצים ב־`public/images/`) וסדר הגלריה

## משתני סביבה

| משתנה | ברירת מחדל | תיאור |
|---|---|---|
| `NEXT_PUBLIC_INDEXABLE` | `false` | `true` מאפשר אינדוקס במנועי חיפוש. להשאיר `false` עד שיש דומיין |
| `NEXT_PUBLIC_SITE_URL` | – | כתובת האתר הסופית (canonical, sitemap) |

## הערות

- הפרויקט משתמש ב־Cache Components של Next.js: אין להשתמש ב־`new Date()` או בנתונים משתנים ב־Server Components. חישוב "פתוח עכשיו" נעשה בצד הלקוח.
