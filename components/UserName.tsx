"use client";
import { CITIZEN, departmentName, roleOf } from "@/lib/account";
import type { Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";
import { Avatar } from "./Avatar";
import { useCitizen } from "./portal/SessionGate";

/** The signed-in person above the site name: photo, name, role and department. */
export function UserName({ lang }: { lang: Locale }) {
  const citizen = useCitizen();
  if (!citizen) return null;
  const department = departmentName(citizen.department)[lang];
  const role = getPortalText(lang).account.roles[roleOf(citizen)];
  // "Citizen (not employed yet)" already says both.
  const about = citizen.department === CITIZEN && !citizen.boss ? department : `${role}${lang === "ar" ? "، " : ", "}${department}`;
  return (
    <p className="wrap user-name">
      <Avatar name={citizen.name} number={citizen.id} photo={citizen.photo} />
      <strong><bdi>{citizen.name}</bdi></strong>
      <span className="user-role">{about}</span>
    </p>
  );
}
