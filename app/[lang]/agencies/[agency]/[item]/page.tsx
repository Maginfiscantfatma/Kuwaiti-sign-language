import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHeading } from "@/components/PageHeading";
import { BackLink } from "@/components/portal/BackLink";
import { ItemView } from "@/components/portal/ItemView";
import { ManagerGate } from "@/components/portal/ManagerGate";
import { agencies, findAgency, findItem } from "@/data/agencies";
import { getPage } from "@/lib/page";

type Props = PageProps<"/[lang]/agencies/[agency]/[item]">;

export const generateStaticParams = () =>
  agencies.flatMap(({ id, items }) => items.map((item) => ({ agency: id, item: item.id })));

async function load(params: Props["params"]) {
  const { agency: agencyId, item: itemId } = await params;
  const agency = findAgency(agencyId);
  const item = findItem(agency, itemId);
  if (!agency || !item) notFound();
  return { ...(await getPage(params)), agency, item };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { item, lang } = await load(params);
  return { title: item.label[lang] };
}

export default async function ItemPage({ params }: Props) {
  const { agency, item, lang } = await load(params);
  return (
    <ManagerGate active={agency.managerOnly} lang={lang}>
      <div className="wrap page">
        <BackLink href={`/${lang}/agencies/${agency.id}`}>{agency.name[lang]}</BackLink>
        <PageHeading title={item.label[lang]} />
        <ItemView agency={agency} item={item} lang={lang} />
      </div>
    </ManagerGate>
  );
}
