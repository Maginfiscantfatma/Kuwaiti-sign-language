import { ButtonLink } from "@/components/ButtonLink";
import { HeroDemo } from "@/components/HeroDemo";
import { GoldLine } from "@/components/GoldLine";
import { TopicGrid } from "@/components/TopicGrid";
import { topics } from "@/data/signs";
import { getPage } from "@/lib/page";

export default async function HomePage({ params }: PageProps<"/[lang]/samples">) {
  const { lang, t } = await getPage(params);
  return (
    <>
      <section className="hero">
        <div className="wrap hero-row">
          <div className="hero-text">
            <h1>{t.home.title}</h1>
            <p>{t.home.intro}</p>
            <div className="actions">
              <ButtonLink href={`/${lang}/learn`} variant="light">
                {t.home.start}
              </ButtonLink>
              <ButtonLink href={`/${lang}/quiz`} variant="plain">
                {t.home.quiz}
              </ButtonLink>
            </div>
          </div>
          <HeroDemo signs={topics[0].signs} lang={lang} />
        </div>
      </section>
      <GoldLine />
      <div className="wrap stack">
        <section>
          <h2>{t.home.topics}</h2>
          <TopicGrid lang={lang} />
        </section>
        <section>
          <h2>{t.home.partsTitle}</h2>
          <ul className="parts">
            {t.home.parts.map((part) => (
              <li key={part.title}>
                <h3>{part.title}</h3>
                <p>{part.text}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
