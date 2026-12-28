"use client";
import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";
import { Icon, type IconName } from "../Icon";
import { useSignPreview } from "./SignPreview";

type Props = { href: string; icon: IconName; label: string; tag?: string; clipKey: string; lang: Locale; row?: boolean };

/** An icon link. Pointing at it shows its sign; touch screens use the small hand button. */
export function SignLink({ href, icon, label, tag, clipKey, lang, row }: Props) {
  const show = useSignPreview();
  const reveal = () => show({ clipKey, label });
  return (
    <div
      className={`sign-link${row ? " sign-link-row" : ""}`}
      onPointerEnter={(e) => e.pointerType === "mouse" && reveal()}
    >
      <Link href={href} onFocus={(e) => e.currentTarget.matches(":focus-visible") && reveal()}>
        <span className="icon-tile">
          <Icon name={icon} />
        </span>
        <span className="sign-link-label">
          {label}
          {tag && <span className="tag">{tag}</span>}
        </span>
      </Link>
      <button type="button" aria-label={getPortalText(lang).sign.show(label)} onClick={reveal}>
        <Icon name="hand" />
      </button>
    </div>
  );
}
