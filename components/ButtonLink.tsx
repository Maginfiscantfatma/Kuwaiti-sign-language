import Link from "next/link";
import type { ReactNode } from "react";

type Props = { href: string; variant?: "primary" | "plain" | "light"; children: ReactNode };

export function ButtonLink({ href, variant = "plain", children }: Props) {
  return (
    <Link href={href} className={`btn btn-${variant}`}>
      {children}
    </Link>
  );
}
