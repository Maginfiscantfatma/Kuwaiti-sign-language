import type { Sky } from "@/lib/weather";

const SUN = "M12 8a4 4 0 1 0 .01 0M12 2v2.500M12 19.500V22M2 12h2.500M19.5 12H22M5 5l1.8 1.800M17.2 17.200L19 19M19 5l-1.8 1.800M6.8 17.200L5 19";
const MOON = "M20 14.500A8.5 8.5 0 1 1 9.5 4 7 7 0 0 0 20 14.500z";
const CLOUD = "M7 17a4 4 0 0 1 0-8 5.5 5.5 0 0 1 10.5 1.500A3.3 3.3 0 0 1 17 17z";
const PATHS: Record<Exclude<Sky, "clear">, string> = {
  partly: `${CLOUD}M15 5.500a3.5 3.5 0 0 1 5 4M17 2v1M22 6l-1 .5`,
  cloudy: CLOUD,
  fog: "M4 8h16M6 12h14M4 16h12",
  rain: `${CLOUD}M8 20l-.5 1.500M12 20l-.5 1.500M16 20l-.5 1.5`,
  snow: `${CLOUD}M8 21h.01M12 21h.01M16 21h.01`,
  storm: `${CLOUD}M12.5 12l-2 4h3l-2 5`,
};

export function SkyIcon({ sky, isDay }: { sky: Sky; isDay: boolean }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d={sky === "clear" ? (isDay ? SUN : MOON) : PATHS[sky]} />
    </svg>
  );
}
