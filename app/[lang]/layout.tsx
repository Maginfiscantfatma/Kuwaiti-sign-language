import type { Metadata } from "next";
import { Alexandria, IBM_Plex_Sans_Arabic } from "next/font/google";
import { CitizenProvider } from "@/components/portal/SessionGate";
import { SignBox } from "@/components/signbox/SignBox";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteTop } from "@/components/SiteTop";
import { roleOf } from "@/lib/account";
import { dirOf, locales } from "@/lib/i18n";
import { getPage } from "@/lib/page";
import { currentPerson } from "@/lib/server/person";
import "../themes.css";
import "../globals.css";
import "../portal.css";

const heading = Alexandria({ variable: "--font-heading", subsets: ["arabic", "latin"] });
const body = IBM_Plex_Sans_Arabic({
  variable: "--font-body",
  subsets: ["arabic", "latin"],
  weight: ["400", "600"],
});

export const generateStaticParams = () => locales.map((lang) => ({ lang }));

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { t } = await getPage(params);
  return {
    title: { default: t.siteTitle, template: `%s | ${t.siteName}` },
    description: t.siteDescription,
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang, t } = await getPage(params);
  const person = await currentPerson();
  // Only what the screens need goes to the browser.
  const citizen = person && { id: person.id, name: person.name, department: person.department, boss: person.boss, photo: person.photo };
  return (
    <html lang={lang} dir={dirOf(lang)} className={`${heading.variable} ${body.variable}`}>
      {/* The role picks the colours, see themes.css. */}
      <body data-role={person ? roleOf(person) : undefined}>
        <a href="#main" className="skip-link">
          {t.skip}
        </a>
        <CitizenProvider citizen={citizen}>
          <SiteTop lang={lang} />
          <main id="main">{children}</main>
          <SignBox lang={lang} />
        </CitizenProvider>
        <SiteFooter lang={lang} />
      </body>
    </html>
  );
}
