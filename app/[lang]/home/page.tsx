import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { ProfileView } from "@/components/account/ProfileView";
import { HomeBanner } from "@/components/home/HomeBanner";
import { SessionGate } from "@/components/portal/SessionGate";
import { getHomeText } from "@/lib/homeText";
import { getPage } from "@/lib/page";
import { currentPerson } from "@/lib/server/person";

type Props = PageProps<"/[lang]/home">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: getHomeText((await getPage(params)).lang).title };
}

/** The first page after signing in: only your profile. */
export default async function HomePage({ params }: Props) {
  const { lang } = await getPage(params);
  const person = await currentPerson();
  if (!person) redirect(`/${lang}`);
  const { id, name, email, department, dob, phone, boss, photo } = person;
  const profile = { id, name, email, department, dob, phone, boss, photo };
  return (
    <SessionGate lang={lang}>
      <div className="wrap page home">
        <HomeBanner profile={profile} lang={lang} />
        <ProfileView profile={profile} lang={lang} />
      </div>
    </SessionGate>
  );
}
