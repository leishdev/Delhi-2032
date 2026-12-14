"use client";
// Role and access settings, set once and read everywhere (Wayfinding, Checkout, …). Persisted to localStorage.
import { useCallback, useSyncExternalStore } from "react";

export type Role = "spectator" | "athlete" | "coach";
export type Settings = {
  role: Role;
  stepFree: boolean;
  vibrate: boolean;
  quietRooms: boolean;
  audioDescription: boolean;
};

const KEY = "d2032.settings";
// Defaults match Profile (29:1077).
export const defaultSettings: Settings = { role: "spectator", stepFree: true, vibrate: true, quietRooms: false, audioDescription: true };

const listeners = new Set<() => void>();
let cache: Settings | null = null;

function read(): Settings {
  if (cache) return cache;
  try {
    cache = { ...defaultSettings, ...JSON.parse(localStorage.getItem(KEY) || "{}") };
  } catch {
    cache = defaultSettings;
  }
  return cache!;
}

export function setSettings(patch: Partial<Settings>) {
  cache = { ...read(), ...patch };
  localStorage.setItem(KEY, JSON.stringify(cache));
  listeners.forEach((l) => l());
}

const subscribe = (l: () => void) => {
  listeners.add(l);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      cache = null;
      l();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(l);
    window.removeEventListener("storage", onStorage);
  };
};

export function useSettings() {
  const s = useSyncExternalStore(subscribe, read, () => defaultSettings);
  const set = useCallback((patch: Partial<Settings>) => setSettings(patch), []);
  return [s, set] as const;
}

/** Small generic persisted state (checklists, notes, …). */
export function usePersisted<T>(key: string, initial: T) {
  const get = useCallback(() => {
    try {
      const v = localStorage.getItem(key);
      return v == null ? JSON.stringify(initial) : v;
    } catch {
      return JSON.stringify(initial);
    }
  }, [key, initial]);
  const raw = useSyncExternalStore(subscribe, get, () => JSON.stringify(initial));
  const value = JSON.parse(raw) as T;
  const set = useCallback(
    (v: T) => {
      localStorage.setItem(key, JSON.stringify(v));
      listeners.forEach((l) => l());
    },
    [key],
  );
  return [value, set] as const;
}
