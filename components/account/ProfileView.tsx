"use client";
import { useState } from "react";
import type { Details } from "@/lib/account";
import type { Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";
import { DeleteAccount } from "./DeleteAccount";
import { DetailsForm } from "./DetailsForm";
import { PasswordForm } from "./PasswordForm";

export type Profile = Details & { id: string; email: string; boss: boolean; photo: string | null };
type Panel = "none" | "details" | "password" | "remove";

/** Everything the person gave at sign up, with the ways to change it or leave. */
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

  const { name, email, department, dob, phone, id } = profile;
  const birthday = new Date(`${dob}T00:00Z`).toLocaleDateString(lang === "ar" ? "ar-KW-u-nu-arab" : "en-GB", { dateStyle: "long", timeZone: "UTC" });
  // Name, role and department are in the banner above.
  const list = [
    [t.email, email],
    [t.password, t.hidden],
    [t.dob, birthday],
    [t.phone, phone],
    [t.number, id],
  ];
  return (
    <section className="home-panel profile">
      <h2>{t.title}</h2>
      <p role="status" className="saved">{news}</p>
      {panel === "details" ? (
        <DetailsForm start={{ name, department, dob, phone }} onClose={close} lang={lang} />
      ) : (
        <dl className="details">
          {list.map(([label, value]) => (
            <div key={label}>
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
