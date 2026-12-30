import "server-only";
import type { Sender } from "@/lib/review";
import { db, rows } from "./db";

type Row = { virtual_number: string; name: string; department: string; photo: string | null };

/** Names, departments and photos by virtual number. Only for replies to the manager. */
export async function loadSenders() {
  const people = rows<Row[]>(await db().from("profiles").select("virtual_number, name, department, photo"));
  const byNumber = new Map(people.map(({ virtual_number, ...person }) => [virtual_number, person]));
  return (number: string): Sender => byNumber.get(number) ?? null;
}
