import type { Sign } from "@/data/signs";
import { getMessages, num, type Locale } from "@/lib/i18n";
import { ButtonLink } from "./ButtonLink";
import { SignGrid } from "./SignGrid";

type Props = { missed: Sign[]; total: number; onRestart: () => void; lang: Locale };

export function QuizResult({ missed, total, onRestart, lang }: Props) {
  const t = getMessages(lang).quiz;
  return (
    <section className="result">
      <h1 role="status">{t.score(num(total - missed.length, lang), num(total, lang))}</h1>
      <p>{missed.length ? t.review : t.perfect}</p>
      {missed.length > 0 && <SignGrid signs={missed} lang={lang} />}
      <div className="actions">
        <button type="button" className="btn btn-primary" onClick={onRestart}>
          {t.again}
        </button>
        <ButtonLink href={`/${lang}/quiz`}>{t.other}</ButtonLink>
      </div>
    </section>
  );
}
