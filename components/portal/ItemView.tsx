import type { Agency, Item } from "@/data/agencies";
import type { Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";
import { AbilityTest } from "./AbilityTest";
import { AnswerView } from "./AnswerView";
import { LevelBrowser } from "./LevelBrowser";
import { ProjectEditor } from "./ProjectEditor";
import { ProjectForm } from "./ProjectForm";
import { ProjectList } from "./ProjectList";
import { RequestView } from "./RequestView";
import { ResultsView } from "./ResultsView";
import { Speller } from "./Speller";
import { StaffAnswer } from "./StaffAnswer";
import { TimesView } from "./TimesView";

/** Picks what to show for a question or request. */
export function ItemView({ agency, item, lang }: { agency: Agency; item: Item; lang: Locale }) {
  const label = item.label[lang];
  switch (item.tool) {
    case "levels": return <LevelBrowser lang={lang} />;
    case "times": return <TimesView lang={lang} />;
    case "speller": return <Speller lang={lang} />;
    case "test": return <AbilityTest lang={lang} />;
    case "results": return <ResultsView lang={lang} />;
    case "project-new": return <ProjectForm lang={lang} />;
    case "project-edit": return <ProjectEditor lang={lang} />;
    case "project-track": return <ProjectList statuses={["review", "accepted", "rejected", "withdrawn"]} lang={lang} />;
    case "project-done": return <ProjectList statuses={["done"]} lang={lang} />;
    case undefined: break;
    default: return <StaffAnswer tool={item.tool} label={label} lang={lang} />;
  }
  if (!item.answer) return <RequestView agencyId={agency.id} itemId={item.id} label={label} lang={lang} />;
  return (
    <AnswerView clipKey={`answer:${agency.id}:${item.id}`} label={label} text={item.answer.ar} heading={getPortalText(lang).answer.sample} lang={lang}>
      <p className="answer-main">{item.answer[lang]}</p>
    </AnswerView>
  );
}
