import { agencies } from "@/data/agencies";
import type { Localized } from "./i18n";

/** What people fill in about themselves. The same checks run in the form and on the server. */
export type Details = { name: string; department: string; dob: string; phone: string };

export const CITIZEN = "citizen";
export const departments: { id: string; name: Localized }[] = [
  { id: CITIZEN, name: { en: "Citizen (not employed yet)", ar: "مواطن (لم يتم توظيفه بعد)" } },
  ...agencies.map(({ id, name }) => ({ id, name })),
];
/** What a person is on this site. */
export const roleOf = ({ boss, department }: { boss: boolean; department: string }) =>
  boss ? "manager" : department === CITIZEN ? "citizen" : "employee";
export const departmentName = (id: string): Localized => departments.find((d) => d.id === id)?.name ?? { en: id, ar: id };

/** Turns Arabic-Indic digits into 0-9. */
const plainDigits = (text: string) => text.replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660));
export const today = () => new Date().toISOString().slice(0, 10);

const isDate = (text: string) =>
  /^\d{4}-\d{2}-\d{2}$/.test(text) && new Date(`${text}T00:00Z`).toJSON()?.slice(0, 10) === text;

export const cleanDetails = ({ name, department, dob, phone }: Details): Details => ({
  name: name.trim(),
  department,
  dob,
  phone: plainDigits(phone.trim()),
});

/** The fields that still need fixing, after cleaning. */
export function wrongDetails({ name, department, dob, phone }: Details) {
  const checks: Record<keyof Details, boolean> = {
    name: name.length >= 2 && name.length <= 80,
    department: departments.some((d) => d.id === department),
    dob: isDate(dob) && dob >= "1900-01-01" && dob <= today(),
    phone: /^[0-9+() -]{4,20}$/.test(phone) && /\d{4}/.test(phone.replace(/\D/g, "")),
  };
  return (Object.keys(checks) as (keyof Details)[]).filter((field) => !checks[field]);
}

export const cleanEmail = (text: string) => text.trim().toLowerCase();
export const isEmail = (text: string) => text.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@.]{2,}$/.test(text);
export const cleanPassword = (text: string) => plainDigits(text.trim());
/** Exactly 3 digits. */
export const isPassword = (text: string) => /^\d{3}$/.test(text);
