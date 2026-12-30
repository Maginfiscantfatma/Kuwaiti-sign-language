"use client";
import type { Tool } from "@/data/agencies";
import { useSaved } from "@/lib/api";
import { describeStaff, type StaffRecord, type StaffRow } from "@/lib/citizenRecord";
import { arabicFor } from "@/lib/arabicWords";
import { num, type Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";
import { AnswerView } from "./AnswerView";
import { Loaded } from "./Loaded";
import { ProfileTable } from "./ProfileTable";
import { useSignedIn } from "./SessionGate";

const plainYear = (year: number, lang: Locale) =>
  new Intl.NumberFormat(lang === "ar" ? "ar-u-nu-arab" : "en", { useGrouping: false }).format(year);

function answerFor(tool: Tool, { work }: StaffRecord, lang: Locale) {
  const t = getPortalText(lang).answer;
  if (!work) return tool === "hired" ? t.pendingHire : t.afterHire;
  const job = lang === "en" ? work.job.en.toLowerCase() : work.job.ar;
  const place = work.workplace[lang];
  const answers: Partial<Record<Tool, string>> = {
    hired: t.hired(job, place, plainYear(work.startYear, lang)),
    job: t.job(job, place),
    salary: t.salary(num(work.salary, lang)),
    retirement: t.retirement(plainYear(work.retireYear, lang), num(work.years, lang)),
    bonus: t.bonus(num(work.bonus, lang)),
  };
  return answers[tool];
}

/** Answers from the citizen's made-up staff details. */
export function StaffAnswer({ tool, label, lang }: { tool: Tool; label: string; lang: Locale }) {
  const citizen = useSignedIn();
  const saved = useSaved<StaffRow>("staff", citizen.id);
  return (
    <Loaded from={saved} lang={lang}>
      {(row) => {
        const record = describeStaff(row);
        const inArabic = tool === "profile" ? arabicFor("item:staff-bureau:profile") : answerFor(tool, record, "ar");
        return (
          <AnswerView clipKey={`answer:staff-bureau:${tool}`} label={label} text={inArabic} heading={getPortalText(lang).answer.sample} lang={lang}>
            {tool === "profile"
              ? <ProfileTable citizen={citizen} record={record} lang={lang} />
              : <p className="answer-main">{answerFor(tool, record, lang)}</p>}
          </AnswerView>
        );
      }}
    </Loaded>
  );
}
