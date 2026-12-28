import { ButtonLink } from "../ButtonLink";
import { PageHeading } from "../PageHeading";

/** Explains why a screen is closed and where to go instead. */
export function Blocked({ title, text, href, action }: Record<"title" | "text" | "href" | "action", string>) {
  return (
    <div className="wrap page">
      <PageHeading title={title} intro={text} />
      <ButtonLink href={href} variant="primary">{action}</ButtonLink>
    </div>
  );
}
