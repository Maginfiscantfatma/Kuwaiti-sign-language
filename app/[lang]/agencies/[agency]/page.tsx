import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHeading } from "@/components/PageHeading";
import { BackLink } from "@/components/portal/BackLink";
import { ItemList } from "@/components/portal/ItemList";
import { ManagerGate } from "@/components/portal/ManagerGate";
import { agencies, findAgency } from "@/data/agencies";
import { getPage } from "@/lib/page";
import { getPortalText } from "@/lib/portalText";

type Props = PageProps<"/[lang]/agencies/[agency]">;

export const generateStaticParams = () => agencies.map(({ id }) => ({ agency: id }));

async function load(params: Props["params"]) {
  const agency = findAgency((await params).agency);
  if (!agency) notFound();
  return { ...(await getPage(params)), agency };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { agency, lang } = await load(params);
  return { title: agency.name[lang] };
}

export default async function AgencyPage({ params }: Props) {
  const { agency, lang } = await load(params);
  return (
    <ManagerGate active={agency.managerOnly} lang={lang}>
      <div className="wrap page">
        <BackLink href={`/${lang}/agencies`}>{getPortalText(lang).agency.back}</BackLink>
        <PageHeading title={agency.name[lang]} />
        <ItemList agency={agency} lang={lang} />
      </div>
    </ManagerGate>
  );
}
