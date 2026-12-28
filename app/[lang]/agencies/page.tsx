import type { Metadata } from "next";
import { PageHeading } from "@/components/PageHeading";
import { AgencyList } from "@/components/portal/AgencyList";
import { getPage } from "@/lib/page";
import { getPortalText } from "@/lib/portalText";

type Props = PageProps<"/[lang]/agencies">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: getPortalText((await getPage(params)).lang).nav.agencies };
}

export default async function AgenciesPage({ params }: Props) {
  const { lang } = await getPage(params);
  const t = getPortalText(lang).agencies;
  return (
    <div className="wrap page">
      <PageHeading title={t.title} intro={t.intro} />
      <AgencyList lang={lang} />
    </div>
  );
}
