import type { Metadata } from "next";
import { PageHeading } from "@/components/PageHeading";
import { MyRequests } from "@/components/portal/MyRequests";
import { SessionGate } from "@/components/portal/SessionGate";
import { getPage } from "@/lib/page";
import { getPortalText } from "@/lib/portalText";

type Props = PageProps<"/[lang]/requests">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: getPortalText((await getPage(params)).lang).myRequests.title };
}

export default async function MyRequestsPage({ params }: Props) {
  const { lang } = await getPage(params);
  const t = getPortalText(lang).myRequests;
  return (
    <SessionGate lang={lang}>
      <div className="wrap page">
        <PageHeading title={t.title} intro={t.intro} />
        <MyRequests lang={lang} />
      </div>
    </SessionGate>
  );
}
