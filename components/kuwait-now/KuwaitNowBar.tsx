"use client";
import type { Locale } from "@/lib/i18n";
import { getWeatherText } from "@/lib/weather";
import { KuwaitClock } from "./KuwaitClock";
import { useKuwaitNow } from "./useKuwaitNow";
import { WeatherNow } from "./WeatherNow";

/** The strip at the top of every screen: Kuwait City's weather and time. */
export function KuwaitNowBar({ lang }: { lang: Locale }) {
  const { now, weather, loaded } = useKuwaitNow();
  const t = getWeatherText(lang);
  return (
    <section className="now-bar" aria-label={t.region}>
      <div className="wrap">
        <span className="now-city">{t.city}</span>
        {weather && <WeatherNow weather={weather} lang={lang} />}
        {loaded && !weather && <span>{t.unavailable}</span>}
        {now && <KuwaitClock now={now} lang={lang} />}
        <a className="now-source" href="https://open-meteo.com/">{t.source}</a>
      </div>
    </section>
  );
}
