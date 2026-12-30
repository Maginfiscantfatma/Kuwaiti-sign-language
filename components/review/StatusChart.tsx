import { num, type Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";
import type { ProjectStatus } from "@/lib/projects";
import { BarChart } from "./BarChart";

type Props = { title: string; statuses: ProjectStatus[]; items: { status: ProjectStatus }[]; lang: Locale };

/** How many there are of each status. */
export function StatusChart({ title, statuses, items, lang }: Props) {
  const names = getPortalText(lang).sent.states;
  const bars = statuses.map((s) => {
    const value = items.filter((x) => x.status === s).length;
    return { key: s, label: names[s], value, text: num(value, lang) };
  });
  return <BarChart title={title} bars={bars} />;
}
