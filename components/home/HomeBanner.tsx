import { aboutPerson } from "@/lib/about";
import { getHomeText } from "@/lib/homeText";
import type { Locale } from "@/lib/i18n";
import type { Profile } from "../account/ProfileView";
import { PhotoPicker } from "../account/PhotoPicker";
import { Waves } from "../Waves";

/** The welcome and your photo, on top of the waves. The only place on this page with your name and role. */
export function HomeBanner({ profile, lang }: { profile: Profile; lang: Locale }) {
  const { name, id, photo, boss } = profile;
  return (
    <section className="banner">
      <div className="banner-row">
        <h1>{getHomeText(lang).welcome}</h1>
        <PhotoPicker name={name} number={id} photo={photo} boss={boss} lang={lang}>
          <p className="banner-name">
            <strong><bdi>{name}</bdi></strong>
            <span>{aboutPerson(profile, lang)}</span>
          </p>
        </PhotoPicker>
      </div>
      <Waves className="waves-banner" />
    </section>
  );
}
