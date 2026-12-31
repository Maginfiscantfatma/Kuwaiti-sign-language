import type { Metadata } from "next";
import { PageHeading } from "@/components/PageHeading";
import { MyRequests } from "@/components/portal/MyRequests";
import { Replies } from "@/components/portal/Replies";
import { SessionGate } from "@/components/portal/SessionGate";
import { getHomeText } from "@/lib/homeText";
import { getPage } from "@/lib/page";
import { getPortalText } from "@/lib/portalText";
import { currentPerson } from "@/lib/server/person";

type Props = PageProps<"/[lang]/requests">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: getPortalText((await getPage(params)).lang).myRequests.title };
}

export default async function MyRequestsPage({ params }: Props) {
  const { lang } = await getPage(params);
  const t = getPortalText(lang).myRequests;
  // The manager answers, so there are no replies to show.
  const getsReplies = !(await currentPerson())?.boss;
  return (
    <SessionGate lang={lang}>
      <div className="wrap page requests-page">
        <PageHeading title={t.title} intro={t.intro} />
        {getsReplies && <Replies lang={lang} />}
        <section>
          {getsReplies && <h2>{getHomeText(lang).allRequests}</h2>}
          <MyRequests lang={lang} />
        </section>
      </div>
    </SessionGate>
  );
}
