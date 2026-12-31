"use client";
import { usePathname } from "next/navigation";
import { aboutPerson } from "@/lib/about";
import type { Locale } from "@/lib/i18n";
import { Avatar } from "./Avatar";
import { useCitizen } from "./portal/SessionGate";

/** The signed-in person under the site name: photo, name, role and department in one frame. the profile page shows them itself. */
export function UserName({ lang }: { lang: Locale }) {
  const citizen = useCitizen();
  const onHome = usePathname() === `/${lang}/home`;
  if (!citizen || onHome) return null;
  return (
    <div className="user-name">
      <Avatar name={citizen.name} number={citizen.id} photo={citizen.photo} />
      <p>
        <strong><bdi>{citizen.name}</bdi></strong>
        <span>{aboutPerson(citizen, lang)}</span>
      </p>
    </div>
  );
}
