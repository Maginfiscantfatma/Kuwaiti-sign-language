import type { recordFor } from "@/lib/citizenRecord";
import { num, type Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";
import type { Citizen } from "@/lib/session";

type Props = { citizen: Citizen; record: ReturnType<typeof recordFor>; lang: Locale };

export function ProfileTable({ citizen, record, lang }: Props) {
  const t = getPortalText(lang).profile;
  const work = record.hired
    ? [
        [t.workplace, record.workplace[lang]],
        [t.job, record.job[lang]],
        [t.salary, t.dinars(num(record.salary, lang))],
        [t.sick, t.days(num(record.sickLeave, lang))],
        [t.annual, t.days(num(record.annualLeave, lang))],
        [t.promotions, num(record.promotions, lang)],
        [t.courses, record.courses.map((c) => c[lang]).join(lang === "ar" ? "، " : ", ")],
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
