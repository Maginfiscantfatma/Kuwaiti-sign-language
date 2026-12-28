import { LoginForm } from "@/components/portal/LoginForm";
import { getPage } from "@/lib/page";
import { getPortalText } from "@/lib/portalText";

export default async function LoginPage({ params }: PageProps<"/[lang]">) {
  const { lang } = await getPage(params);
  const t = getPortalText(lang).login;
  return (
    <section className="hero login">
      <div className="wrap hero-row">
        <div className="hero-text">
          <h1>{t.title}</h1>
          <p>{t.intro}</p>
        </div>
        <LoginForm lang={lang} />
      </div>
    </section>
  );
}
