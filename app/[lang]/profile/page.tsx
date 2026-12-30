import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { ProfileView } from "@/components/account/ProfileView";
import { PageHeading } from "@/components/PageHeading";
import { getPage } from "@/lib/page";
import { getPortalText } from "@/lib/portalText";
import { currentPerson } from "@/lib/server/person";

type Props = PageProps<"/[lang]/profile">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: getPortalText((await getPage(params)).lang).account.title };
}

export default async function ProfilePage({ params }: Props) {
  const { lang } = await getPage(params);
  const person = await currentPerson();
  if (!person) redirect(`/${lang}`);
  const { id, name, email, department, dob, phone, boss, photo } = person;
  return (
    <div className="wrap page">
      <PageHeading title={getPortalText(lang).account.title} />
      <ProfileView profile={{ id, name, email, department, dob, phone, boss, photo }} lang={lang} />
    </div>
  );
}
