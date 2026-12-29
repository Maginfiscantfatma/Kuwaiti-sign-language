"use client";
import { useState } from "react";
import useSWR, { mutate } from "swr";

/** Calls our own server, which talks to the database. */
async function call<T>(path: string, citizenId: string, method = "GET", body?: object): Promise<T> {
  const response = await fetch(`/api/portal/${path}`, {
    method,
    headers: { "x-virtual-number": citizenId, ...(body && { "Content-Type": "application/json" }) },
    body: body && JSON.stringify(body),
  });
  if (!response.ok) throw new Error(`${response.status}`);
  return response.json();
}

/** Loads saved data and keeps it fresh when the person comes back to the page. */
export const useSaved = <T,>(path: string, citizenId: string) =>
  useSWR<T>([path, citizenId], ([p, id]: [string, string]) => call<T>(p, id));

export type Saved<T> = { data?: T; error?: unknown; mutate: () => unknown };

/** Sends a change, then reloads every list that starts with `reload`. */
export function useSave(citizenId: string, reload: string) {
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);

  /** True when the change was saved. */
  const save = async (method: "POST" | "PATCH", path: string, body: object) => {
    setBusy(true);
    setFailed(false);
    const saved = await call(path, citizenId, method, body).then(
      () => true,
      () => false,
    );
    // Reload after a failure too: someone else may have changed it first.
    await mutate((key) => Array.isArray(key) && String(key[0]).startsWith(reload)).catch(() => {});
    setFailed(!saved);
    setBusy(false);
    return saved;
  };
  return { save, busy, failed };
}
