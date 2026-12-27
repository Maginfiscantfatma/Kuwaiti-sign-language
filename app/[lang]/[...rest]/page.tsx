import { notFound } from "next/navigation";

/** Unknown addresses show the not-found screen in the right language. */
export default function UnknownPage() {
  notFound();
}
