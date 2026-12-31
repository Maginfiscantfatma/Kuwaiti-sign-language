import { redirect } from "next/navigation";
import { getPage } from "@/lib/page";

/** The profile is now part of the home page. Old links still work. */
export default async function ProfilePage({ params }: PageProps<"/[lang]/profile">) {
  redirect(`/${(await getPage(params)).lang}/home`);
}
