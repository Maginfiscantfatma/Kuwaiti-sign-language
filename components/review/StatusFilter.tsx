import { num, type Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";
import type { ProjectStatus } from "@/lib/projects";
import { Field } from "../portal/Field";

export type Shown = ProjectStatus | "all";
type Props = { statuses: ProjectStatus[]; items: { status: ProjectStatus }[]; value: Shown; onPick: (value: Shown) => void; lang: Locale };

/** Narrows a list to one status. Each choice says how many there are. */
export function StatusFilter({ statuses, items, value, onPick, lang }: Props) {
  const { review: t, sent } = getPortalText(lang);
  const count = (status: ProjectStatus) => items.filter((x) => x.status === status).length;
  return (
    <div className="status-filter">
      <Field label={t.show}>
        <select value={value} onChange={(e) => onPick(e.target.value as Shown)}>
          <option value="all">{t.all} ({num(items.length, lang)})</option>
          {statuses.map((s) => <option key={s} value={s}>{sent.states[s]} ({num(count(s), lang)})</option>)}
        </select>
      </Field>
    </div>
  );
}
