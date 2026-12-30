import { findAgency } from "@/data/agencies";
import { levels } from "@/data/levels";

const terms = new Map(levels.flatMap((level) => level.terms).map((term) => [term.key, term.spelled ?? term.label.ar]));

/** The Arabic words for a sign key. The cartoon spells these in both languages. */
export function arabicFor(key: string) {
  const [group, id, item] = key.split(":");
  if (group === "letter") return id;
  if (group === "item") return findAgency(id)?.items.find((x) => x.id === item)?.label.ar;
  return terms.get(key);
}
