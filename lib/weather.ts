import type { Locale, Localized } from "./i18n";

export type Sky = "clear" | "partly" | "cloudy" | "fog" | "rain" | "snow" | "storm";
export type Weather = { temperature: number; humidity: number; wind: number; sky: Sky; isDay: boolean };

/** What /api/kuwait-now returns. `weather` is null when the weather service does not answer. */
export type KuwaitNow = { city: "Kuwait City"; timeZone: "Asia/Kuwait"; time: string; weather: Weather | null };

export const TIME_ZONE = "Asia/Kuwait";

const SOURCE =
  "https://api.open-meteo.com/v1/forecast?latitude=29.3759&longitude=47.9774" +
  "&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m,is_day&timezone=Asia%2FKuwait";
const REFRESH_SECONDS = 600;
const TIMEOUT_MS = 5000;

/** Groups the international (WMO) weather codes. */
const skyFor = (code: number): Sky => {
  if (code === 0) return "clear";
  if (code <= 2) return "partly";
  if (code === 3) return "cloudy";
  if (code <= 48) return "fog";
  if (code >= 95) return "storm";
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return "snow";
  return "rain";
};

/** Current weather in Kuwait City from Open-Meteo, asked for at most every 10 minutes. */
export async function fetchWeather(): Promise<Weather | null> {
  try {
    const response = await fetch(SOURCE, {
      next: { revalidate: REFRESH_SECONDS },
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!response.ok) return null;
    const { current: c } = await response.json();
    const values = [c.temperature_2m, c.relative_humidity_2m, c.wind_speed_10m, c.weather_code];
    if (!values.every(Number.isFinite)) return null;
    return {
      temperature: Math.round(c.temperature_2m),
      humidity: Math.round(c.relative_humidity_2m),
      wind: Math.round(c.wind_speed_10m),
      sky: skyFor(c.weather_code),
      isDay: c.is_day === 1,
    };
  } catch {
    return null;
  }
}

export const skyNames: Record<Sky, Localized> = {
  clear: { en: "Clear", ar: "صافٍ" },
  partly: { en: "Partly cloudy", ar: "غائم جزئياً" },
  cloudy: { en: "Cloudy", ar: "غائم" },
  fog: { en: "Fog", ar: "ضباب" },
  rain: { en: "Rain", ar: "ممطر" },
  snow: { en: "Snow", ar: "ثلوج" },
  storm: { en: "Thunderstorm", ar: "عاصفة رعدية" },
};

const text = {
  en: {
    region: "Time and weather in Kuwait City",
    city: "Kuwait City",
    humidity: (n: string) => `Humidity ${n}%`,
    wind: (n: string) => `Wind ${n} km/h`,
    unavailable: "Weather is not available now",
    source: "Weather: Open-Meteo",
  },
  ar: {
    region: "الوقت والطقس في مدينة الكويت",
    city: "مدينة الكويت",
    humidity: (n: string) => `الرطوبة ${n}٪`,
    wind: (n: string) => `الرياح ${n} كم/س`,
    unavailable: "الطقس غير متوفر الآن",
    source: "الطقس: Open-Meteo",
  },
};
export const getWeatherText = (lang: Locale) => text[lang];
