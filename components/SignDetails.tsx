import { motions, places, shapes, type Sign } from "@/data/signs";
import { getMessages, type Locale } from "@/lib/i18n";

export function SignDetails({ sign, lang }: { sign: Sign; lang: Locale }) {
  const { parts } = getMessages(lang);
  const rows = [
    [parts.shape, shapes[sign.shape][lang]],
    [parts.place, places[sign.place][lang]],
    [parts.motion, motions[sign.motion][lang]],
  ];
  return (
    <dl className="details">
      {rows.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
