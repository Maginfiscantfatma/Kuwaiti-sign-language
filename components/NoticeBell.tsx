"use client";
import Link from "next/link";
import { getHomeText } from "@/lib/homeText";
import { num, type Locale } from "@/lib/i18n";
import { useNotices } from "@/lib/notices";
import type { Citizen } from "@/lib/session";
import { Icon } from "./Icon";
import { useCitizen } from "./portal/SessionGate";

/** A bell with the number of new replies. For the manager, it counts what is waiting. */
export function NoticeBell({ lang }: { lang: Locale }) {
  const citizen = useCitizen();
  return citizen && <Bell citizen={citizen} lang={lang} />;
}

function Bell({ citizen, lang }: { citizen: Citizen; lang: Locale }) {
  const t = getHomeText(lang);
  const count = useNotices(citizen).data?.filter((n) => n.isNew).length ?? 0;
  const label = count ? t.bell(num(count, lang)) : t.noBell;
  return (
    <Link href={citizen.boss ? `/${lang}/agencies/review` : `/${lang}/requests#replies`} className="bell" aria-label={label} title={label}>
      <Icon name="bell" />
      {count > 0 && <span className="bell-count">{num(count, lang)}</span>}
    </Link>
  );
}
