import { redirect } from "next/navigation";
import { AuthScreen } from "@/components/account/AuthScreen";
import { SignInForm } from "@/components/account/SignInForm";
import { getPage } from "@/lib/page";
import { currentPerson } from "@/lib/server/person";

export default async function SignInPage({ params }: PageProps<"/[lang]">) {
  const { lang } = await getPage(params);
  if (await currentPerson()) redirect(`/${lang}/agencies`);
  return <AuthScreen lang={lang}><SignInForm lang={lang} /></AuthScreen>;
}
