"use client";
import { useEffect, useState } from "react";
import type { AslReply, AslSign } from "@/lib/asl";

let request: Promise<AslSign[]> | undefined;

/** One request serves every sign on the screen. A failed one is tried again next time. */
function loadSigns() {
  request ??= fetch("/api/asl")
    .then((response) => {
      if (!response.ok) throw new Error();
      return response.json() as Promise<AslReply>;
    })
    .then((reply) => reply.signs)
    .catch((error) => {
      request = undefined;
      throw error;
    });
  return request;
}

/** The American sign for a key: undefined while loading, null when there is none. */
export function useAslSign(key: string): AslSign | null | undefined {
  const [signs, setSigns] = useState<AslSign[] | null>();
  useEffect(() => {
    let active = true;
    loadSigns().then(
      (list) => active && setSigns(list),
      () => active && setSigns(null),
    );
    return () => {
      active = false;
    };
  }, []);
  return signs && (signs.find((sign) => sign.key === key) ?? null);
}
