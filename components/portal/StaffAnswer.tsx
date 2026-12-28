"use client";
import type { Tool } from "@/data/agencies";
import { recordFor } from "@/lib/citizenRecord";
import { num, type Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";
import { AnswerView } from "./AnswerView";
import { ProfileTable } from "./ProfileTable";
import { useSignedIn } from "./SessionGate";

const plainYear = (year: number, lang: Locale) =>
  new Intl.NumberFormat(lang === "ar" ? "ar-u-nu-arab" : "en", { useGrouping: false }).format(year);

/** Answers worked out from the citizen's made-up staff details. */
export function StaffAnswer({ tool, label, lang }: { tool: Tool; label: string; lang: Locale }) {
  const citizen = useSignedIn();
  const record = recordFor(citizen.id);
  const t = getPortalText(lang).answer;
  const job = lang === "en" ? record.job.en.toLowerCase() : record.job.ar;
  const place = record.workplace[lang];

  const answers: Partial<Record<Tool, string>> = {
    hired: t.hired(job, place, plainYear(record.startYear, lang)),
    job: t.job(job, place),
    salary: t.salary(num(record.salary, lang)),
    retirement: t.retirement(plainYear(record.retireYear, lang), num(record.years, lang)),
    bonus: t.bonus(num(record.bonus, lang)),
  };
  const waiting = tool === "hired" ? t.pendingHire : t.afterHire;

  return (
    <AnswerView clipKey={`answer:staff-bureau:${tool}`} label={label} heading={t.sample} lang={lang}>
      {tool === "profile" ? (
        <ProfileTable citizen={citizen} record={record} lang={lang} />
      ) : (
        <p className="answer-main">{record.hired ? answers[tool] : waiting}</p>
      )}
    </AnswerView>
  );
}
