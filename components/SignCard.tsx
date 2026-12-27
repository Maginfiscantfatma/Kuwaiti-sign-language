"use client";
import Link from "next/link";
import type { Sign } from "@/data/signs";
import { getMessages, type Locale } from "@/lib/i18n";
import { useProgress } from "@/lib/progress";
import { Signer } from "./Signer";

export function SignCard({ sign, lang }: { sign: Sign; lang: Locale }) {
  const learned = useProgress().learned.includes(sign.id);
  return (
    <Link href={`/${lang}/learn/${sign.topic}/${sign.id}`} className="card">
      <Signer sign={sign} lang={lang} />
      <span className="card-title">{sign.word[lang]}</span>
      {learned && <span className="learned-tag">✓ {getMessages(lang).learn.learnedTag}</span>}
    </Link>
  );
}
