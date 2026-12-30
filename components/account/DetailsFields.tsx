import { departments, today, type Details } from "@/lib/account";
import type { Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";
import { Field } from "../portal/Field";

type Props = { value: Details; wrong: (keyof Details)[]; onChange: (value: Details) => void; lang: Locale };

/** Name, department, date of birth and phone. Sign up and the profile both use it. */
export function DetailsFields({ value, wrong, onChange, lang }: Props) {
  const t = getPortalText(lang).account;
  const errorOf = (field: keyof Details) => (wrong.includes(field) ? t.errors[field] : undefined);
  const bind = (field: keyof Details) => ({
    value: value[field],
    "aria-invalid": wrong.includes(field),
    onChange: (e: { target: { value: string } }) => onChange({ ...value, [field]: e.target.value }),
  });
  return (
    <>
      <Field label={t.name} error={errorOf("name")}>
        <input dir="auto" maxLength={80} autoComplete="off" {...bind("name")} />
      </Field>
      <Field label={t.department} error={errorOf("department")}>
        <select {...bind("department")}>
          <option value="" disabled>{t.pickDepartment}</option>
          {departments.map(({ id, name }) => <option key={id} value={id}>{name[lang]}</option>)}
        </select>
      </Field>
      <Field label={t.dob} error={errorOf("dob")}>
        <input type="date" min="1900-01-01" max={today()} autoComplete="off" {...bind("dob")} />
      </Field>
      <Field label={t.phone} error={errorOf("phone")}>
        <input type="tel" dir="ltr" maxLength={20} autoComplete="off" {...bind("phone")} />
      </Field>
    </>
  );
}
