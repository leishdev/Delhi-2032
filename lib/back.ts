"use client";
import { useRouter } from "next/navigation";
import { useCallback } from "react";

const KEY = "d2032.navStack";

function read(): string[] {
  try {
    return JSON.parse(sessionStorage.getItem(KEY) ?? "[]");
  } catch {
    return [];
  }
}
function write(stack: string[]) {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(stack.slice(-30)));
  } catch {}
}

/** Called by the shells on each route change, so Back knows which in-app screen came before. */
export function recordNavigation(path: string) {
  const stack = read();
  if (stack[stack.length - 1] === path) return; // same screen (reload or effect re-run)
  if (stack[stack.length - 2] === path) stack.pop(); // the browser's own Back
  else stack.push(path);
  write(stack);
}

/**
 * Back as a forward navigation tagged "nav-back", so the screen slides back the way it came.
 * Opened straight from a shared link, it goes to a parent screen instead.
 */
export function useBack(fallback: string) {
  const router = useRouter();
  return useCallback(() => {
    const stack = read();
    const prev = stack.length > 1 ? stack[stack.length - 2] : fallback;
    write(stack.slice(0, -2));
    router.push(prev, { transitionTypes: ["nav-back"] });
  }, [router, fallback]);
}
