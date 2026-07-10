// כתובת האתר לפרודקשן — נקבעת ב-Vercel דרך משתנה הסביבה NEXT_PUBLIC_SITE_URL
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
