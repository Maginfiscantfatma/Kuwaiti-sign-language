import type { Metadata } from "next";
import { Alexandria, IBM_Plex_Sans_Arabic } from "next/font/google";
import { CitizenProvider } from "@/components/portal/SessionGate";
import { KuwaitNowBar } from "@/components/kuwait-now/KuwaitNowBar";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { dirOf, locales } from "@/lib/i18n";
import { getPage } from "@/lib/page";
import { currentPerson } from "@/lib/server/person";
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
      <body>
        <a href="#main" className="skip-link">
          {t.skip}
        </a>
        <KuwaitNowBar lang={lang} />
        <CitizenProvider citizen={citizen}>
          <SiteHeader lang={lang} />
          <main id="main">{children}</main>
        </CitizenProvider>
        <SiteFooter lang={lang} />
      </body>
    </html>
  );
}
