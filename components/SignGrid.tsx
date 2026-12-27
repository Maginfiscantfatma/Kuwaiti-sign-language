import type { Sign } from "@/data/signs";
import type { Locale } from "@/lib/i18n";
import { SignCard } from "./SignCard";

export function SignGrid({ signs, lang }: { signs: Sign[]; lang: Locale }) {
  return (
    <ul className="grid">
      {signs.map((sign) => (
        <li key={sign.id}>
          <SignCard sign={sign} lang={lang} />
        </li>
      ))}
    </ul>
  );
}
