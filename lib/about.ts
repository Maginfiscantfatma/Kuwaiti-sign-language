import { CITIZEN, departmentName, roleOf } from "./account";
import type { Locale } from "./i18n";
import { getPortalText } from "./portalText";
import type { Citizen } from "./session";

/** Role and department in one line. */
export function aboutPerson({ boss, department }: Pick<Citizen, "boss" | "department">, lang: Locale) {
  const place = departmentName(department)[lang];
  // "Citizen (not employed yet)" already says both.
  if (department === CITIZEN && !boss) return place;
  return `${getPortalText(lang).account.roles[roleOf({ boss, department })]}${lang === "ar" ? "، " : ", "}${place}`;
}
