# Tarot Academy — אתר לימוד טארוט

אתר תוכן/קורס ללימוד תחום הטארוט: היסטוריה, מבנה הדק (Major/Minor Arcana), משמעויות קלפים, פריסות (spreads), ותרגול. **זהו אתר לימודי — לא מנוע קריאת קלפים חי.**

## Stack טכני

| שכבה | טכנולוגיה | הערה |
|---|---|---|
| Framework | Next.js 15 (App Router) | SSG-first, ISR לעדכוני תוכן |
| שפה | TypeScript (strict) | |
| סטיילינג | Tailwind CSS | + design tokens לפי `CLAUDE.md` |
| תוכן | MDX + Content Collections | כל קלף/שיעור = קובץ MDX |
| אנימציות | Motion (mini Framer Motion) + CSS keyframes | ראה `css-animations` skill |
| פריסה (RTL) | Hebrew-first, `dir="rtl"` ברירת מחדל | |
| Deployment | Vercel | |
| בדיקות | Vitest + Playwright (E2E) | |

> אין Backend/DB בשלב הזה — כל התוכן סטטי (MDX). אם בהמשך יתווספו: מעקב התקדמות משתמש, בוחן/quiz עם שמירת ציונים, או תשלום לקורס — ראה סעיף "הרחבות עתידיות" ב-`spec.md`.

## התקנה

```bash
git clone <repo-url>
cd tarot-academy
npm install
npm run dev
```

האתר עולה על `http://localhost:3000`.

## פקודות עיקריות

```bash
npm run dev        # פיתוח מקומי
npm run build      # בילד פרודקשן
npm run lint       # ESLint + type-check
npm run test       # Vitest (unit)
npm run test:e2e   # Playwright
npm run content:new -- --card="The Fool"   # סקריפט ליצירת MDX חדש לקלף
```

## מבנה תיקיות

```
/app                    # Next.js App Router — routes
/content
  /cards                # 78 קבצי MDX — קלף לכל Arcana
  /lessons               # שיעורי תיאוריה (מבוא, יסודות, נומרולוגיה...)
  /spreads               # תיאורי פריסות (3 קלפים, צלב קלטי...)
/components             # רכיבי UI משותפים
/lib                     # utils, content loaders, types
/public                  # תמונות קלפים, אייקונים
/CLAUDE.md               # הנחיות לעבודה עם Claude Code על הריפו
/spec.md                 # ספק טכני + תוכן מלא
```

## עבודה עם Claude Code

הריפו בנוי לעבודה עם **Claude Code** (VS Code / CLI). לפני כל שינוי משמעותי — Claude קורא את `CLAUDE.md` (כללי עבודה) ואת `spec.md` (מה בדיוק צריך להיבנות). אין לסטות מה-Design Tokens המוגדרים שם בלי אישור.

## סטטוס

✅ M0–M4 הושלמו: 78 קלפים עם תמונות RWS, גלריה עם סינון וחיפוש, 6 שיעורים עם
מעקב התקדמות (localStorage), 5 פריסות עם דיאגרמות SVG, מילון מונחים, SEO
(sitemap/robots/metadata) וסריקות נגישות אוטומטיות (axe) ב-E2E.

הרחבות אפשריות: ראה `SPEC.md §6` (מה במפורש לא כלול ב-v1).
