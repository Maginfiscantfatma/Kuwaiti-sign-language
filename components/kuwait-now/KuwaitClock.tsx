import type { Locale } from "@/lib/i18n";
import { TIME_ZONE } from "@/lib/weather";

const formats = (locale: string) => ({
  date: new Intl.DateTimeFormat(locale, { timeZone: TIME_ZONE, weekday: "long", day: "numeric", month: "long" }),
  time: new Intl.DateTimeFormat(locale, { timeZone: TIME_ZONE, hour: "numeric", minute: "2-digit", hour12: true }),
});
const FORMATS = { en: formats("en-GB"), ar: formats("ar-KW-u-ca-gregory-nu-arab") };

/** Always Kuwait's time, wherever the visitor is. */
export function KuwaitClock({ now, lang }: { now: Date; lang: Locale }) {
  const { date, time } = FORMATS[lang];
  return (
    <time dateTime={now.toISOString()}>
      <strong>{time.format(now)}</strong>
      <span className="now-extra">{date.format(now)}</span>
    </time>
  );
}
