import type { StaffRecord } from "@/lib/citizenRecord";
import { num, type Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";
import type { Citizen } from "@/lib/session";

type Props = { citizen: Citizen; record: StaffRecord; lang: Locale };

export function ProfileTable({ citizen, record, lang }: Props) {
  const t = getPortalText(lang).profile;
  const { work: w } = record;
  const work = w
    ? [
        [t.workplace, w.workplace[lang]],
        [t.job, w.job[lang]],
        [t.salary, t.dinars(num(w.salary, lang))],
        [t.sick, t.days(num(w.sickLeave, lang))],
        [t.annual, t.days(num(w.annualLeave, lang))],
        [t.promotions, num(w.promotions, lang)],
        [t.courses, w.courses.map((c) => c[lang]).join(lang === "ar" ? "، " : ", ")],
      ]
    : [[t.workplace, t.waiting]];
  const rows = [
    [t.name, citizen.name],
    [t.id, citizen.id],
    [t.phone, record.phone],
    [t.home, t.area(num(record.area, lang))],
    ...work,
  ];
  return (
    <dl className="details">
      {rows.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd><bdi>{value}</bdi></dd>
        </div>
      ))}
    </dl>
  );
}
