"use client";
import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";
import { Icon, type IconName } from "../Icon";
import { useSignPreview } from "./SignPreview";

type Props = { href: string; icon: IconName; label: string; clipKey: string; lang: Locale; row?: boolean };

/** An icon link. Its small hand button shows its sign. */
export function SignLink({ href, icon, label, clipKey, lang, row }: Props) {
  const show = useSignPreview();
  return (
    <div className={`sign-link${row ? " sign-link-row" : ""}`}>
      <Link href={href}>
        <span className="icon-tile">
          <Icon name={icon} />
        </span>
        <span className="sign-link-label">{label}</span>
      </Link>
      <button type="button" aria-label={getPortalText(lang).sign.show(label)} title={getPortalText(lang).sign.reveal} onClick={() => show({ clipKey, label })}>
        <Icon name="hand" />
      </button>
    </div>
  );
}
