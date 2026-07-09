# CLAUDE.md — הנחיות עבודה על ריפו Tarot Academy

מסמך זה מיועד ל-Claude Code (VS Code / CLI) שעובד על הריפו. קרא אותו **לפני** כל שינוי, יחד עם `spec.md`.

## מהו הפרויקט
אתר לימוד טארוט (תוכן סטטי, MDX). **לא** מנוע קריאת קלפים. אל תוסיף RNG/AI-interpretation/auth/DB בלי שהוגדר מפורשות ב-`spec.md` וקיבלת אישור מפורש מהמשתמש — זה שינוי scope, לא באג.

## Stack (קבוע — אל תחליף בלי אישור)
- Next.js 15, App Router, TypeScript strict
- Tailwind CSS
- Content Collections + Zod ל-MDX (`/content/{cards,lessons,spreads}`)
- Vitest (unit), Playwright (E2E)
- Deployment: Vercel

## חוקי ברזל (Design)
1. **ערכת נושא בהירה בלבד.** אין Dark Mode. זו לא בחירה אסתטית — זו מדיניות עקבית של הסטודיו לכל תוכן חינוכי/הרצאתי (בניגוד לכלי Forge הפנימיים שהם dark+כתום). אם תוצג בקשה ל-dark mode לאתר הזה — תשאל, אל תניח.
2. פונט: Heebo. RTL כברירת מחדל (`dir="rtl"` ב-`<html>`), עם isolation נכון למחרוזות אנגליות (שמות קלפים).
3. אקסנט צבע אחד עקבי — לא כתום (כדי לא להתבלבל עם מוצרי Forge/Prompt Forge של הסטודיו).
4. נגישות: כל תמונת קלף (78!) חייבת alt-text משמעותי — לא "card image", אלא "The Fool — קלף 0, ארקנה גדולה".

## חוקי תוכן
- כל קלף/שיעור/פריסה הוא קובץ MDX עם frontmatter לפי ה-schema המדויק ב-`spec.md §2`. אל תמציא שדות חדשים בלי לעדכן גם את ה-Zod schema וגם את `spec.md`.
- Build **חייב** להיכשל אם frontmatter לא תקין — אל תוסיף fallback שקט ("אם חסר שדה, תמלא ברירת מחדל") כי זה מסתיר טעויות תוכן על פני 78 קבצים.
- דוגמאות/פרשנויות בקלפים ובשיעורים — שפה חינוכית-היסטורית-סימבולית. לא ניסוח שמשתמע כחיזוי ("הקלף אומר שתפגוש מישהו חדש") — תמיד לנסח כ"סימבוליקה מסורתית מקושרת ל..." או דומה.

## workflow מומלץ בעבודה עם Claude Code
- לפני הוספת עמוד/רכיב חדש: תבדוק אם קיים תקדים דומה ברכיבים הקיימים (`/components`) לפני שאתה יוצר חדש — עקביות > דופליקציה.
- שינוי ב-schema (`/lib/schema.ts`) → תמיד תעדכן גם MDX קיימים שנפגעים וגם `spec.md §2`.
- אל תרוץ `npm run build` בלי להריץ `npm run lint` קודם — content collections נכשל לרוב על type errors בפני MDX frontmatter, עדיף לתפוס מוקדם.
- בסוף session (אם רלוונטי): סיכום קצר מה נבנה/נלמד לפי `session-retrospective` skill.

## מה לשאול לפני שממשיכים
- אם מתבקשת תוספת שחורגת מ-scope v1 (auth, תשלום, AI interpretation, reading engine אמיתי) — **עצור ותשאל**, אל תניח שזו הרחבה טבעית. ראה `spec.md §6` לרשימת ה"לא כלול" המפורשת.
- אם חסר תוכן (תמונת קלף/טקסט) — אל תמלא "placeholder generic" בלי לסמן אותו בבירור (למשל `TODO-CONTENT` ב-frontmatter) כדי שלא ייכנס לפרודקשן בטעות.

## קבצי ייחוס
- `spec.md` — הספק המלא (sitemap, content models, milestones)
- `README.md` — setup ופקודות להרצה מקומית