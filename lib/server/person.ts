import "server-only";
import { cookies } from "next/headers";
import { cache } from "react";
import type { Details } from "@/lib/account";
import type { Citizen } from "@/lib/session";
import { openAuth } from "./auth";
import { db, rows } from "./db";
import { ApiError } from "./errors";

export type Person = Citizen & Details & { accountId: string; email: string };

type Row = Details & { virtual_number: string; is_boss: boolean; photo: string | null };

export async function auth() {
  const jar = await cookies();
  const service = openAuth({
    getAll: () => jar.getAll(),
    setAll: (list) => {
      try {
        list.forEach(({ name, value, options }) => jar.set(name, value, options));
      } catch {
        // Screens cannot set cookies. proxy.ts has already renewed them.
      }
    },
  });
  if (!service) throw new ApiError(503, "The database key is missing. See README.md.");
  return service;
}

/** The person whose sign in was verified, or null. A deleted account has no profile, so it is signed out. */
export const getPerson = cache(async (): Promise<Person | null> => {
  const { data } = await (await auth()).getClaims();
  if (!data) return null;
  const { sub, email } = data.claims;
  const [row] = rows<Row[]>(
    await db().from("profiles").select("name, department, dob, phone, virtual_number, is_boss, photo").eq("id", sub),
  );
  if (!row) return null;
  const { virtual_number, is_boss, photo, ...details } = row;
  return { ...details, id: virtual_number, boss: is_boss, photo, accountId: sub, email: email ?? "" };
});

/** For screens: when the database does not answer, the person sees the sign in screen instead of a crash. */
export async function currentPerson() {
  // Outside the try, because Next.js uses an error here to learn that the screen depends on the visitor.
  await cookies();
  try {
    return await getPerson();
  } catch (error) {
    console.error("Could not read the person:", error instanceof Error ? error.message : error);
    return null;
  }
}
