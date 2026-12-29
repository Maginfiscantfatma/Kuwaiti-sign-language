"use client";
import { useSyncExternalStore } from "react";

/**
 * A value kept in this browser. `use()` returns null until the page is live in
 * the browser, so the server and the first render always agree.
 */
export function createStore<T>(
  kind: "local" | "session",
  key: string,
  empty: T,
  isValid: (value: unknown) => value is T,
  /** Changes what an older version of the site saved into today's shape. */
  upgrade: (raw: unknown) => unknown = (raw) => raw,
) {
  const listeners = new Set<() => void>();
  let cached: { value: T } | null = null;
  const storage = () => (kind === "local" ? localStorage : sessionStorage);

  const get = (): T => {
    if (!cached) {
      let value = empty;
      try {
        const raw = upgrade(JSON.parse(storage().getItem(key) ?? "null"));
        if (isValid(raw)) value = raw;
      } catch {
        // Blocked or damaged storage: start from the empty value.
      }
      cached = { value };
    }
    return cached.value;
  };

  const set = (value: T) => {
    cached = { value };
    try {
      storage().setItem(key, JSON.stringify(value));
    } catch {
      // Storage is blocked or full: the value still works until the page closes.
    }
    listeners.forEach((notify) => notify());
  };

  const subscribe = (notify: () => void) => {
    const onStorage = (e: StorageEvent) => {
      if (e.storageArea !== storage() || (e.key !== key && e.key !== null)) return;
      cached = null;
      notify();
    };
    listeners.add(notify);
    window.addEventListener("storage", onStorage);
    return () => {
      listeners.delete(notify);
      window.removeEventListener("storage", onStorage);
    };
  };

  const use = (): T | null => useSyncExternalStore<T | null>(subscribe, get, () => null);
  return { get, set, use };
}

export const isRecord = (v: unknown): v is Record<string, unknown> =>
  typeof v === "object" && v !== null && !Array.isArray(v);
