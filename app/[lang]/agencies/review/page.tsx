import type { Metadata } from "next";
import { PageHeading } from "@/components/PageHeading";
import { ManagerGate } from "@/components/portal/ManagerGate";
import { ReviewBoard } from "@/components/review/ReviewBoard";
import { getPage } from "@/lib/page";
import { getPortalText } from "@/lib/portalText";

type Props = PageProps<"/[lang]/agencies/review">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: getPortalText((await getPage(params)).lang).review.title };
}

export default async function ReviewPage({ params }: Props) {
  const { lang } = await getPage(params);
  const t = getPortalText(lang).review;
  return (
    <ManagerGate lang={lang}>
      <div className="wrap page">
        <PageHeading title={t.title} intro={t.intro} />
        <ReviewBoard lang={lang} />
      </div>
    </ManagerGate>
  );
}
