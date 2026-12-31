import { REFERENCE, type Agency, type Item, type Tool } from "@/data/agencies";
import type { Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";
import type { IconName } from "../Icon";
import { SignLink } from "./SignLink";
import { SignPreview } from "./SignPreview";

const TOOL_ICONS: Partial<Record<Tool, IconName>> = { levels: "steps", speller: "letters", test: "check", results: "chart" };
const iconFor = ({ tool, kind }: Item): IconName => (tool && TOOL_ICONS[tool]) || kind;

/** An agency's questions and requests. */
export function ItemList({ agency, lang }: { agency: Agency; lang: Locale }) {
  const t = getPortalText(lang).agency;
  const groups = [
    { kind: "question", title: t.questions },
    { kind: "request", title: t.requests },
  ];
  const first = agency.items.find((i) => i.kind === "question") ?? agency.items[0];
  return (
    <SignPreview first={{ clipKey: `item:${agency.id}:${first.id}`, label: first.label[lang] }} canHide={agency.id !== REFERENCE} lang={lang}>
      {groups.map(({ kind, title }) => (
        <section key={kind} className="item-group">
          <h2>{title}</h2>
          <ul>
            {agency.items.filter((i) => i.kind === kind).map((item) => (
              <li key={item.id}>
                <SignLink
                  row
                  href={`/${lang}/agencies/${agency.id}/${item.id}`}
                  icon={iconFor(item)}
                  label={item.label[lang]}
                  clipKey={`item:${agency.id}:${item.id}`}
                  lang={lang}
                />
              </li>
            ))}
          </ul>
        </section>
      ))}
    </SignPreview>
  );
}
