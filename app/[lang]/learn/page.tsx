import type { Metadata } from "next";
import { PageHeading } from "@/components/PageHeading";
import { TopicGrid } from "@/components/TopicGrid";
import { getPage } from "@/lib/page";

type Props = PageProps<"/[lang]/learn">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: (await getPage(params)).t.learn.title };
}

export default async function LearnPage({ params }: Props) {
  const { lang, t } = await getPage(params);
  return (
    <div className="wrap page">
      <PageHeading title={t.learn.title} intro={t.learn.intro} />
      <TopicGrid lang={lang} />
    </div>
  );
}
