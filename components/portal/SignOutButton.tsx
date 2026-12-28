"use client";
import { useRouter } from "next/navigation";
import type { Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";
import { signOut, useCitizen } from "@/lib/session";

export function SignOutButton({ lang }: { lang: Locale }) {
  const citizen = useCitizen();
  const router = useRouter();
  if (!citizen) return null;
  const leave = () => {
    signOut();
    router.push(`/${lang}`);
  };
  return (
    <button type="button" className="sign-out" onClick={leave}>{getPortalText(lang).nav.signOut}</button>
  );
}
