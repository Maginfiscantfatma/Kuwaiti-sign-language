import { SessionGate } from "@/components/portal/SessionGate";
import { getPage } from "@/lib/page";

export default async function AgenciesLayout({ children, params }: LayoutProps<"/[lang]/agencies">) {
  const { lang } = await getPage(params);
  return <SessionGate lang={lang}>{children}</SessionGate>;
}
