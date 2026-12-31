import type { IconName } from "@/components/Icon";
import { agencies } from "@/data/agencies";
import { levelNumber, levels } from "@/data/levels";
import { MOST, OTHER, type Chart, type Entry, type Slice } from "./charts";
import { getChartText } from "./chartText";
import { num, type Locale } from "./i18n";
import { percent } from "./percent";
import { getPortalText } from "./portalText";
import type { ProjectStatus } from "./projects";
import { requestNames, type SentRequest } from "./requests";
import { bestScore, PASS, type Attempt } from "./results";
import type { Sent } from "./review";

const STATUS_ICONS: Record<ProjectStatus, IconName> = { review: "clock", accepted: "check", rejected: "cross", done: "flag", withdrawn: "back" };
const LEVEL_ICONS: IconName[] = ["letters", "clock", "numbers", "people", "badge", "house", "chat"];

const newestFirst = (a: Entry, b: Entry) => b.at - a.at;
const count = (entries: Entry[], lang: Locale) => ({ value: entries.length, text: num(entries.length, lang), entries: entries.sort(newestFirst) });

/** The dates of a request or project. `title` is its name. */
export const sentEntry = (sent: Sent & { status: ProjectStatus }, title: string, number: string, lang: Locale): Entry => ({
  id: sent.id,
  title,
  who: sent.from?.name ?? number,
  at: sent.sentAt,
  state: getPortalText(lang).sent.states[sent.status],
});

/** How many there are of each status. */
export function statusChart<T extends { status: ProjectStatus }>(id: string, title: string, statuses: ProjectStatus[], items: T[], entry: (item: T) => Entry, lang: Locale): Chart {
  const names = getPortalText(lang).sent.states;
  const slices = statuses.map((s): Slice => ({ key: s, name: names[s], icon: STATUS_ICONS[s], ...count(items.filter((x) => x.status === s).map(entry), lang) }));
  return { id, title, kind: "count", dated: "sent", slices };
}

/** How many requests each agency has. The smallest ones share one part when there are too many. */
export function agencyChart(title: string, requests: SentRequest[], entry: (request: SentRequest) => Entry, lang: Locale): Chart {
  const all = agencies
    .map(({ id, name, icon }): Slice => ({ key: id, name: name[lang], icon, ...count(requests.filter((x) => x.key.startsWith(`${id}:`)).map(entry), lang) }))
    .filter((s) => s.value > 0);
  const biggest = all.toSorted((a, b) => b.value - a.value).slice(0, all.length > MOST ? MOST - 1 : MOST);
  const slices = all.filter((s) => biggest.includes(s));
  const rest = all.filter((s) => !biggest.includes(s)).flatMap((s) => s.entries);
  if (rest.length) slices.push({ key: OTHER, name: getChartText(lang).other, icon: "dots", ...count(rest, lang) });
  return { id: "agency", title, kind: "count", dated: "sent", sorted: true, slices };
}

export const requestTitle = (request: SentRequest, lang: Locale) => {
  const { item, agency } = requestNames(request, lang);
  return `${item} (${agency})`;
};

/** A result out of 100 for each level: someone's best, or everyone's average. */
export function levelChart<T extends Attempt>(title: string, attempts: T[], how: "best" | "average", who: (attempt: T) => string | undefined, lang: Locale): Chart {
  const { results: r, review } = getPortalText(lang);
  const slices = levels.map(({ id, name }, i): Slice => {
    const own = attempts.filter((a) => a.level === id);
    const average = own.length ? Math.round(own.reduce((sum, a) => sum + a.score, 0) / own.length) : 0;
    const value = how === "best" ? bestScore(attempts, id) ?? 0 : average;
    const full = `${num(levelNumber(id), lang)}. ${name[lang]}`;
    const entries = own.map((a): Entry => ({
      id: a.at,
      title: full,
      who: who(a),
      at: a.at,
      state: `${percent(a.score, lang)} ${a.score >= PASS ? `✓ ${r.passed}` : `✕ ${r.failed}`}`,
    }));
    return { key: String(id), name: full, icon: LEVEL_ICONS[i] ?? "steps", value, text: own.length ? percent(value, lang) : review.notTaken, entries: entries.sort(newestFirst) };
  });
  return { id: "level", title, note: r.passLine(percent(PASS, lang)), kind: "score", dated: "taken", slices };
}
