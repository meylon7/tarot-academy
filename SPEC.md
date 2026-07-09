# Spec — Tarot Academy (אתר לימוד טארוט)

## 0. מטרת המוצר
אתר תוכן שמלמד את תחום הטארוט מאפס ועד רמת קריאה עצמאית בסיסית. **לא** מנוע קריאת קלפים (אין RNG, אין "שאל שאלה וקבל פרשנות"). המשתמש קורא/לומד, לא "מקבל קריאה".

קהל יעד: מתחילים סקרנים + חובבי טארוט שרוצים העמקה מובנית.

---

## 1. מפת אתר (Sitemap)

```
/                       דף בית — הסבר על הקורס, CTA להתחלה
/learn                  מפת לימוד (curriculum) — כל השיעורים לפי סדר
/learn/[lesson-slug]     שיעור בודד (MDX)
/cards                  גלריית 78 קלפים (סינון: Major/Minor, יסוד, מספר)
/cards/[card-slug]       דף קלף — זקיפה/היפוך/יסוד/נומרולוגיה/דוגמאות
/spreads                רשימת פריסות
/spreads/[spread-slug]   הסבר פריסה + תרשים חזותי למיקום קלפים
/glossary               מילון מונחים
/about                  אודות / דיסקליימר
```

---

## 2. מבני תוכן (Content Models)

### 2.1 Card (MDX Frontmatter)
```yaml
slug: the-fool
name_he: השוטה
name_en: The Fool
arcana: major          # major | minor
number: 0
suit: null             # wands | cups | swords | pentacles | null (ל-major)
element: air
keywords_upright: [התחלות חדשות, ספונטניות, תמימות]
keywords_reversed: [פזיזות, חוסר אחריות]
astrology: Uranus
image: /public/cards/00-fool.jpg
related_lessons: [intro-major-arcana]
```
גוף ה-MDX: הסבר מורחב, סיפור/סימבוליקה, שילוב בפריסות נפוצות.

### 2.2 Lesson
```yaml
slug: intro-major-arcana
title: מבוא לארקנה הגדולה
chapter: הקלפים          # שם הפרק שאליו משתייך השיעור (לקיבוץ ב-/learn)
order: 3
duration_min: 12
prerequisites: [intro-tarot-history]
related_cards: [the-fool, the-magician]
```

### 2.3 Spread
```yaml
slug: three-card
title: פריסת שלושה קלפים
positions:
  - { id: 1, label: "עבר", x: 20, y: 50 }
  - { id: 2, label: "הווה", x: 50, y: 50 }
  - { id: 3, label: "עתיד", x: 80, y: 50 }
difficulty: beginner
```
`positions` (x/y יחסיים ב-%) מזינים רכיב SVG/HTML שמצייר את הפריסה — לא drag&drop, רק המחשה חזותית.

---

## 3. עמודים — פירוט פונקציונלי

### 3.1 `/` דף בית
- Hero: כותרת + תת-כותרת + CTA "התחל ללמוד"
- 3 יתרונות (למה ללמוד טארוט / למה כאן)
- תצוגה מקדימה של 3–4 קלפים (אנימציית flip קלה)
- CTA שני: "עיין בגלריית הקלפים"

### 3.2 `/learn` — מפת לימוד
- רשימת שיעורים לפי `order`, מקובצים לפרקים (Chapters)
- אינדיקציה חזותית של תלות בין שיעורים (prerequisites) — לא חוסם, רק מציע סדר
- Progress indicator **client-side בלבד** (localStorage) — ראה סעיף 6 למגבלה

### 3.3 `/learn/[slug]` — שיעור
- תוכן MDX + תמונות/דיאגרמות מוטמעות
- "קלפים קשורים" בתחתית — לינקים ל-`/cards/[slug]`
- ניווט שיעור קודם/הבא

### 3.4 `/cards` — גלריית קלפים
- גריד 78 קלפים, thumbnail + שם
- פילטרים: Major/Minor, יסוד (4), חפיסה (Wands/Cups/Swords/Pentacles)
- חיפוש טקסט חופשי (שם/מילת מפתח)

### 3.5 `/cards/[slug]` — דף קלף
- תמונה גדולה
- טאבים: זקיפה | היפוך | סימבוליקה | נומרולוגיה/אסטרולוגיה
- "מופיע בפריסות" — לינק לפריסות רלוונטיות

### 3.6 `/spreads` + `/spreads/[slug]`
- הסבר + תרשים ויזואלי (SVG) של מיקומי הקלפים
- "מתי להשתמש בפריסה הזו"

### 3.7 `/glossary`
- רשימה אלפביתית (עברית) עם anchor links, מונח + הגדרה קצרה

---

## 4. Design System (חובה — לא לסטות בלי אישור)

- **ערכת נושא: בהירה בלבד.** אין dark mode לתכני הקורס (מדיניות קבועה של הסטודיו — כתום/דארק שמור לכלי Forge הפנימיים, לא לאתר תוכן ציבורי-חינוכי).
- פונט: **Heebo**, RTL מלא כברירת מחדל, תמיכה ב-LTR לשמות קלפים באנגלית בתוך משפט עברי (`unicode-bidi: isolate`)
- צבע אקסנט: גוון אחד עקבי (לבחירה — מומלץ סגול עמוק/זהב עמום, לא כתום-Forge כדי להבדיל מזהות הכלים הפנימיים)
- אנימציות: מינימליות, לפי `css-animations` skill — flip לקלפים, fade/slide לניווט בין שיעורים
- נגישות: ניגודיות AA לפחות, alt-text לכל תמונת קלף (חובה — 78 תמונות!), ניווט מקלדת מלא

---

## 5. ארכיטקטורת תוכן/קוד

```
/content/cards/*.mdx        ← Content Collections טוען ומאמת מול schema (Zod)
/content/lessons/*.mdx
/content/spreads/*.mdx

/lib/content.ts              ← loaders: getAllCards(), getCardBySlug(), getLessonsOrdered()
/lib/schema.ts                ← Zod schemas ל-frontmatter (card/lesson/spread)
/components/CardGallery.tsx
/components/CardDetail.tsx
/components/SpreadDiagram.tsx  ← SVG מבוסס positions[]
/components/LessonNav.tsx
```

Validation: build נכשל אם קובץ MDX לא עומד ב-Zod schema (מונע 78 קלפים עם frontmatter שבור).

---

## 6. מה **לא** נכלל ב-v1 (ותוחם ל"הרחבות עתידיות")

| פיצ'ר | סטטוס | סיבה |
|---|---|---|
| קריאת קלפים אמיתית (RNG + AI interpretation) | ❌ לא ב-v1 | זה מוצר אחר (reading engine) — לא scope של אתר לימוד |
| התחברות/משתמשים/DB | ❌ לא ב-v1 | אתר תוכן סטטי, אין צורך |
| Progress tracking אמיתי (cross-device) | ❌ לא ב-v1 | דורש auth+DB; ב-v1: localStorage בלבד, לא מסונכרן |
| תשלום/מנוי | ❌ לא ב-v1 | אין תוכן פרימיום עדיין |
| Quiz עם ציונים נשמרים | ⏸ אולי v2 | ב-v1 quiz (אם יש) הוא client-side ללא שמירה |

**חשוב:** אם בעתיד תרצה להוסיף reading engine אמיתי (RNG, AI interpretation, marketplace) — זה שינוי ארכיטקטוני משמעותי (auth, DB, LLM API, תשלומים) ולא הרחבה טבעית של הריפו הזה. עדיף repo נפרד או fork ברור, לא "להדביק" מעל אתר התוכן הסטטי.

---

## 7. מילסטונים

- **M0** — Setup: Next.js + Tailwind + Content Collections + Zod schemas, dummy content (2 קלפים, שיעור אחד)
- **M1** — 78 קלפים מלאים (תוכן + תמונות) + גלריה + דף קלף
- **M2** — מודול Learn: 5–8 שיעורי יסוד, ניווט, progress (localStorage)
- **M3** — Spreads: 4–5 פריסות עם דיאגרמת SVG
- **M4** — Polish: נגישות, SEO (metadata per page), Glossary, About/Disclaimer

---

## 8. משפטי/אתי
- Disclaimer קבוע בפוטר + עמוד `/about`: "לצרכי לימוד ותרבות בלבד, אינו תחליף לייעוץ מקצועי (רפואי/משפטי/נפשי/פיננסי)"
- אין claim לחיזוי עתיד — שפה חינוכית/היסטורית/סימבולית בלבד