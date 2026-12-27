"use client";
import { useParams } from "next/navigation";
import { ButtonLink } from "@/components/ButtonLink";
import { PageHeading } from "@/components/PageHeading";
import { getMessages, isLocale } from "@/lib/i18n";

export default function NotFound() {
  const { lang: param } = useParams<{ lang: string }>();
  const lang = isLocale(param) ? param : "en";
  const t = getMessages(lang).notFound;
  return (
    <div className="wrap page">
      <PageHeading title={t.title} intro={t.text} />
      <ButtonLink href={`/${lang}`} variant="primary">
        {t.back}
      </ButtonLink>
    </div>
  );
}
