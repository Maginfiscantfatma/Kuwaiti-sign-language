import "server-only";
import type { Sender } from "@/lib/review";
import { db, rows } from "./db";

type Row = { virtual_number: string; name: string; department: string };

/** Names and departments by virtual number. Only for replies to the manager. */
export async function loadSenders() {
  const people = rows<Row[]>(await db().from("profiles").select("virtual_number, name, department"));
  const byNumber = new Map(people.map(({ virtual_number, name, department }) => [virtual_number, { name, department }]));
  return (number: string): Sender => byNumber.get(number) ?? null;
}
