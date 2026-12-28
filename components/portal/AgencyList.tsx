import { agencies } from "@/data/agencies";
import type { Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";
import { SignLink } from "./SignLink";
import { SignPreview } from "./SignPreview";

export function AgencyList({ lang }: { lang: Locale }) {
  const t = getPortalText(lang);
  return (
    <SignPreview lang={lang}>
      <ul className="agency-grid">
        {agencies.map(({ id, name, icon, managerOnly }) => (
          <li key={id}>
            <SignLink
              href={`/${lang}/agencies/${id}`}
              icon={icon}
              label={name[lang]}
              tag={managerOnly ? t.managerOnly.tag : undefined}
              clipKey={`agency:${id}`}
              lang={lang}
            />
          </li>
        ))}
      </ul>
    </SignPreview>
  );
}
