import { agencies } from "@/data/agencies";
import type { Locale } from "@/lib/i18n";
import { SignLink } from "./SignLink";
import { SignPreview } from "./SignPreview";

export function AgencyList({ lang }: { lang: Locale }) {
  const [{ id, name }] = agencies;
  return (
    <SignPreview first={{ clipKey: `agency:${id}`, label: name[lang] }} canHide lang={lang}>
      <ul className="agency-grid">
        {agencies.map(({ id, name, icon }) => (
          <li key={id}>
            <SignLink
              href={`/${lang}/agencies/${id}`}
              icon={icon}
              label={name[lang]}
              clipKey={`agency:${id}`}
              lang={lang}
            />
          </li>
        ))}
      </ul>
    </SignPreview>
  );
}
