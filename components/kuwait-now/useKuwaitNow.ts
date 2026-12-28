"use client";
import { useEffect, useState } from "react";
import type { KuwaitNow, Weather } from "@/lib/weather";

const REFRESH_MS = 10 * 60 * 1000;

type State = { now: Date | null; weather: Weather | null; loaded: boolean };

/** Asks our API every 10 minutes and ticks the clock each second from the server's time. */
export function useKuwaitNow(): State {
  const [state, setState] = useState<State>({ now: null, weather: null, loaded: false });

  useEffect(() => {
    let offset = 0; // How far this device's clock is from the server's.
    let active = true;
    const tick = () => setState((s) => ({ ...s, now: new Date(Date.now() + offset) }));

    const load = async () => {
      try {
        const response = await fetch("/api/kuwait-now");
        if (!response.ok) throw new Error();
        const data: KuwaitNow = await response.json();
        if (!active) return;
        offset = Date.parse(data.time) - Date.now();
        setState({ now: new Date(data.time), weather: data.weather, loaded: true });
      } catch {
        // Keep the clock going and drop old weather, so nothing out of date is shown.
        if (active) setState((s) => ({ ...s, weather: null, loaded: true }));
      }
    };

    load();
    const clock = setInterval(tick, 1000);
    const refresh = setInterval(load, REFRESH_MS);
    return () => {
      active = false;
      clearInterval(clock);
      clearInterval(refresh);
    };
  }, []);

  return state;
}
