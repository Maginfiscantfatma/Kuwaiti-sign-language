import "server-only";
import { createHash } from "node:crypto";

/**
 * Supabase needs at least 6 characters, so the 3 digits are lengthened here.
 * This does not make them harder to guess: there are still only 1000 choices.
 * Changing this text locks everyone out.
 */
export const storedPassword = (email: string, digits: string) =>
  `Aa1-${createHash("sha256").update(`${email}:${digits}`).digest("base64url")}`;
