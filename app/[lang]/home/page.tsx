import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { ProfileView } from "@/components/account/ProfileView";
import { HomeBanner } from "@/components/home/HomeBanner";
import { HomeSection } from "@/components/home/HomeSection";
import { HomeTiles, type Tile } from "@/components/home/HomeTiles";
import { RecentRequests } from "@/components/home/RecentRequests";
import { Replies } from "@/components/home/Replies";
import { SessionGate } from "@/components/portal/SessionGate";
import { agencies, REFERENCE } from "@/data/agencies";
import { getHomeText } from "@/lib/homeText";
import { getPage } from "@/lib/page";
import { currentPerson } from "@/lib/server/person";

type Props = PageProps<"/[lang]/home">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: getHomeText((await getPage(params)).lang).title };
}

/** The first page after signing in: your profile, the agencies, the reference, then your requests and their replies. */
export default async function HomePage({ params }: Props) {
  const { lang } = await getPage(params);
  const person = await currentPerson();
  if (!person) redirect(`/${lang}`);
  const { id, name, email, department, dob, phone, boss, photo } = person;
  const profile = { id, name, email, department, dob, phone, boss, photo };
  const t = getHomeText(lang);
  const base = `/${lang}/agencies`;
  const someAgencies = agencies
    .filter((a) => a.id !== REFERENCE)
    .slice(0, 6)
    .map(({ id, icon, name }): Tile => ({ href: `${base}/${id}`, icon, label: name[lang] }));
  const tools: Tile[] = [
    { href: `${base}/${REFERENCE}/levels`, icon: "steps", label: t.tools.levels },
    { href: `${base}/${REFERENCE}/times`, icon: "clock", label: t.tools.times },
    { href: `${base}/${REFERENCE}/speller`, icon: "letters", label: t.tools.speller },
    { href: `${base}/${REFERENCE}/test`, icon: "check", label: t.tools.test },
  ];
  return (
    <SessionGate lang={lang}>
      <div className="wrap page home">
        <HomeBanner profile={profile} lang={lang} />
        <ProfileView profile={profile} lang={lang} />
        <HomeSection title={t.agencies} href={base} more={t.allAgencies}><HomeTiles tiles={someAgencies} /></HomeSection>
        <HomeSection title={t.reference} href={`${base}/${REFERENCE}`} more={t.allReference}><HomeTiles tiles={tools} look="green" /></HomeSection>
        <div className="home-panels">
          <RecentRequests lang={lang} />
          <Replies lang={lang} />
        </div>
      </div>
    </SessionGate>
  );
}
