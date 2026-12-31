"use client";
import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";
import { useMouseRest } from "@/lib/useMouseRest";
import { Icon, type IconName } from "../Icon";
import { SIGNER_ABOVE, useSignPreview } from "./SignPreview";

type Props = { href: string; icon: IconName; label: string; clipKey: string; lang: Locale; row?: boolean };

/** An icon link. Resting the mouse on it shows its sign, and so does a click on its small hand button. */
export function SignLink({ href, icon, label, clipKey, lang, row }: Props) {
  const preview = useSignPreview();
  const show = () => preview?.({ clipKey, label });
  const onTile = useMouseRest(() => {
    if (!window.matchMedia(SIGNER_ABOVE).matches) show();
  });
  const t = getPortalText(lang).sign;
  return (
    <div className={`sign-link${row ? " sign-link-row" : ""}`} data-sign={clipKey} {...onTile}>
      <Link href={href}>
        <span className="icon-tile">
          <Icon name={icon} />
        </span>
        <span className="sign-link-label">{label}</span>
      </Link>
      <button type="button" data-sign-button aria-label={t.show(label)} onClick={show}>
        <Icon name="hand" />
      </button>
    </div>
  );
}
