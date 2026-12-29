import type { Localized } from "./i18n";

/** What the boss decides about a request or a project. */
export type Outcome = "accepted" | "rejected";
export type Decision = { status: Outcome; message: Localized; reviewedBy: string };

/** Text a person typed is kept in the one language they wrote it in. */
export const typed = (text: string): Localized => ({ en: text, ar: text });
