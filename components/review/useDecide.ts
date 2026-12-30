"use client";
import { useSave } from "@/lib/api";

/** Saves a decision, then says what was done. The version proves that the manager saw the latest text. */
export function useDecide(topic: "requests" | "projects", onDone: (news: string) => void) {
  const { save, busy, failed } = useSave(topic);
  const change = async ({ id, version }: { id: number; version: number }, body: object, news: string) => {
    onDone("");
    if (await save("PATCH", `${topic}/${id}`, { version, ...body })) onDone(news);
  };
  return { change, busy, failed };
}
