"use client";
import { useRouter } from "next/navigation";
import { useCallback } from "react";

const KEY = "d2032.navDepth";

/** Called by the app shells on each route change, so Back knows whether there is an in-app page to return to. */
export function recordNavigation(path: string) {
  try {
    if (sessionStorage.getItem(KEY + ".last") === path) return; // same screen (reload or effect re-run)
    sessionStorage.setItem(KEY + ".last", path);
    sessionStorage.setItem(KEY, String(Number(sessionStorage.getItem(KEY) ?? 0) + 1));
  } catch {}
}

/** Back that works when a screen is opened straight from a shared link: falls back to a parent screen. */
export function useBack(fallback: string) {
  const router = useRouter();
  return useCallback(() => {
    let depth = 0;
    try {
      depth = Number(sessionStorage.getItem(KEY) ?? 0);
    } catch {}
    if (depth > 1) {
      sessionStorage.setItem(KEY, String(depth - 2));
      sessionStorage.removeItem(KEY + ".last");
      router.back();
    } else router.push(fallback);
  }, [router, fallback]);
}
