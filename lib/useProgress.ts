"use client";

import { useEffect, useState } from "react";

// Progress client-side בלבד (localStorage) — לא מסונכרן בין מכשירים (SPEC §6)
const STORAGE_KEY = "tarot-academy-progress";

function readStorage(): string[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((s) => typeof s === "string") : [];
  } catch {
    return [];
  }
}

export function useProgress() {
  // מתחיל ריק כדי שה-SSR וה-hydration יהיו זהים; נטען ב-effect
  const [done, setDone] = useState<string[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setDone(readStorage());
    setLoaded(true);
  }, []);

  const toggle = (slug: string) => {
    setDone((prev) => {
      const next = prev.includes(slug)
        ? prev.filter((s) => s !== slug)
        : [...prev, slug];
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // localStorage לא זמין (מצב פרטי וכו') — progress פשוט לא יישמר
      }
      return next;
    });
  };

  return { done, loaded, isDone: (slug: string) => done.includes(slug), toggle };
}
