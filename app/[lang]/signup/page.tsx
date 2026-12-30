import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AuthScreen } from "@/components/account/AuthScreen";
import { SignUpForm } from "@/components/account/SignUpForm";
import { getPage } from "@/lib/page";
import { getPortalText } from "@/lib/portalText";
import { currentPerson } from "@/lib/server/person";

type Props = PageProps<"/[lang]/signup">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: getPortalText((await getPage(params)).lang).account.signUp };
}

export default async function SignUpPage({ params }: Props) {
  const { lang } = await getPage(params);
  if (await currentPerson()) redirect(`/${lang}/agencies`);
  return <AuthScreen lang={lang}><SignUpForm lang={lang} /></AuthScreen>;
}
