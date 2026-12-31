"use client";
import { usePathname } from "next/navigation";
import { REFERENCE } from "@/data/agencies";
import { createStore } from "@/lib/browserStore";
import type { Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";
import { Icon } from "../Icon";
import { useCitizen } from "../portal/SessionGate";
import { BoxScreen } from "./BoxScreen";

const boxHidden = createStore<boolean>("local", "sign-box-hidden", false, (v): v is boolean => typeof v === "boolean");

/** The signer that stays on screen and explains the text under the mouse. The Deaf reference has its own signer. */
export function SignBox({ lang }: { lang: Locale }) {
  const pathname = usePathname();
  const citizen = useCitizen();
  const hidden = boxHidden.use() ?? false;
  if (!citizen || pathname.startsWith(`/${lang}/agencies/${REFERENCE}`)) return null;
  if (hidden) {
    return (
      <button type="button" className="btn btn-plain sign-box-open" onClick={() => boxHidden.set(false)}>
        <Icon name="hand" />
        {getPortalText(lang).sign.reveal}
      </button>
    );
  }
  return <BoxScreen key={pathname} onHide={() => boxHidden.set(true)} lang={lang} />;
}
