import type { Metadata } from "next";
import { DictionaryBrowser } from "@/components/DictionaryBrowser";
import { PageHeading } from "@/components/PageHeading";
import { getPage } from "@/lib/page";

type Props = PageProps<"/[lang]/dictionary">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: (await getPage(params)).t.dictionary.title };
}

export default async function DictionaryPage({ params }: Props) {
  const { lang, t } = await getPage(params);
  return (
    <div className="wrap page">
      <PageHeading title={t.dictionary.title} intro={t.dictionary.intro} />
      <DictionaryBrowser lang={lang} />
    </div>
  );
}
