import { num, type Locale } from "@/lib/i18n";
import { getWeatherText, skyNames, type Weather } from "@/lib/weather";
import { SkyIcon } from "./SkyIcon";

export function WeatherNow({ weather, lang }: { weather: Weather; lang: Locale }) {
  const t = getWeatherText(lang);
  return (
    <span className="now-weather">
      <SkyIcon sky={weather.sky} isDay={weather.isDay} />
      <strong><bdi>{num(weather.temperature, lang)}°</bdi></strong>
      <span>{skyNames[weather.sky][lang]}</span>
      <span className="now-extra">{t.humidity(num(weather.humidity, lang))}</span>
      <span className="now-extra">{t.wind(num(weather.wind, lang))}</span>
    </span>
  );
}
