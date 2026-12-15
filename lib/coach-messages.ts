"use client";
import { usePersisted } from "@/lib/settings";

export type SentMessage = { to: string; text: string; at: string };
const EMPTY: SentMessage[] = [];

/** Messages the coach has sent in this browser (demo: nothing leaves the device). */
export function useSentMessages() {
  return usePersisted<SentMessage[]>("d2032.coach.messages", EMPTY);
}
