"use client";
import { useEffect, useState } from "react";

/**
 * A clock that starts at a fixed mock time and then runs in real time, so countdowns move
 * while the prototype is open but always open on the moment shown in the designs.
 */
export function useMockClock(start: string, tickMs = 1000) {
  const base = Date.parse(start);
  const [now, setNow] = useState(base);
  useEffect(() => {
    const opened = Date.now();
    const id = setInterval(() => setNow(base + (Date.now() - opened)), tickMs);
    return () => clearInterval(id);
  }, [base, tickMs]);
  return now;
}
