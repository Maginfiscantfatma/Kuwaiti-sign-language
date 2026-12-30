"use client";
import { useState } from "react";
import useSWR, { mutate } from "swr";

/** Calls our own server, which talks to the database. */
async function call<T>(path: string, method = "GET", body?: object): Promise<T> {
  const response = await fetch(`/api/portal/${path}`, {
    method,
    headers: body && { "Content-Type": "application/json" },
    body: body && JSON.stringify(body),
  });
  if (!response.ok) throw new Error(`${response.status}`);
  return response.json();
}

/** Account changes. Gives back the reply's status, or 0 when nothing answered. */
export const sendAccount = (method: "POST" | "PATCH" | "DELETE", path: string, body?: object) =>
  fetch(`/api/account${path}`, {
    method,
    headers: body && { "Content-Type": "application/json" },
    body: body && JSON.stringify(body),
  }).then(
    (response) => response.status,
    () => 0,
  );

/** Saves your photo, or removes it when there is none. True when it worked. */
export const sendPhoto = (photo: Blob | null) =>
  fetch("/api/account/photo", photo ? { method: "PUT", headers: { "Content-Type": "image/jpeg" }, body: photo } : { method: "DELETE" }).then(
    (response) => response.ok,
    () => false,
  );

/** Opens a screen with a full page load, so nothing of the last person stays in memory. */
export const startFresh = (path: string) => {
  window.location.assign(path);
};

/** Loads saved data and keeps it fresh when the person comes back to the page. */
export const useSaved = <T,>(path: string, citizenId: string) =>
  useSWR<T>([path, citizenId], ([p]: [string, string]) => call<T>(p));

export type Saved<T> = { data?: T; error?: unknown; mutate: () => unknown };

/** Sends a change, then reloads every list that starts with `reload`. */
export function useSave(reload: string) {
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);

  /** True when the change was saved. */
  const save = async (method: "POST" | "PATCH", path: string, body: object) => {
    setBusy(true);
    setFailed(false);
    const saved = await call(path, method, body).then(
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
