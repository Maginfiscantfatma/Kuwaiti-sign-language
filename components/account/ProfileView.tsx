"use client";
import { useState } from "react";
import { aboutPerson } from "@/lib/about";
import type { Details } from "@/lib/account";
import type { Locale } from "@/lib/i18n";
import { getHomeText } from "@/lib/homeText";
import { getPortalText } from "@/lib/portalText";
import { Icon, type IconName } from "../Icon";
import { DeleteAccount } from "./DeleteAccount";
import { DetailsForm } from "./DetailsForm";
import { PasswordForm } from "./PasswordForm";
import { PhotoPicker } from "./PhotoPicker";

export type Profile = Details & { id: string; email: string; boss: boolean; photo: string | null };
type Panel = "none" | "details" | "password" | "remove";

/** One box with everything about the person: photo, name, role and details, with the ways to change them or leave. */
export function ProfileView({ profile, lang }: { profile: Profile; lang: Locale }) {
  const t = getPortalText(lang).account;
  const [panel, setPanel] = useState<Panel>("none");
  const [news, setNews] = useState("");
  const open = (next: Panel) => {
    setNews("");
    setPanel(next);
  };
  const close = (message = "") => {
    setPanel("none");
    setNews(message);
  };

  const { name, email, department, dob, phone, id, photo, boss } = profile;
  const birthday = new Date(`${dob}T00:00Z`).toLocaleDateString(lang === "ar" ? "ar-KW-u-nu-arab" : "en-GB", { dateStyle: "long", timeZone: "UTC" });
  const list: { icon: IconName; label: string; value: string }[] = [
    { icon: "mail", label: t.email, value: email },
    { icon: "lock", label: t.password, value: t.hidden },
    { icon: "calendar", label: t.dob, value: birthday },
    { icon: "phone", label: t.phone, value: phone },
    { icon: "card", label: t.number, value: id },
  ];
  return (
    <section className="profile">
      <h1>{getHomeText(lang).title}</h1>
      <PhotoPicker name={name} number={id} photo={photo} boss={boss} lang={lang}>
        <p className="profile-name">
          <strong><bdi>{name}</bdi></strong>
          <span>{aboutPerson(profile, lang)}</span>
        </p>
      </PhotoPicker>
      <p role="status" className="saved">{news}</p>
      {panel === "details" ? (
        <DetailsForm start={{ name, department, dob, phone }} onClose={close} lang={lang} />
      ) : (
        <dl className="profile-list">
          {list.map(({ icon, label, value }) => (
            <div key={label}>
              <Icon name={icon} />
              <dt>{label}</dt>
              <dd><bdi>{value}</bdi></dd>
            </div>
          ))}
        </dl>
      )}
      {panel === "password" && <PasswordForm email={email} onClose={close} lang={lang} />}
      {panel === "remove" && <DeleteAccount onClose={close} lang={lang} />}
      {panel === "none" && (
        <div className="actions">
          <button type="button" className="btn btn-primary" onClick={() => open("details")}>{t.edit}</button>
          <button type="button" className="btn btn-plain" onClick={() => open("password")}>{t.changePassword}</button>
          <button type="button" className="btn btn-danger" onClick={() => open("remove")}>{t.remove}</button>
        </div>
      )}
    </section>
  );
}
