import { inventStaff, type StaffRow } from "@/lib/citizenRecord";
import { db, rows } from "@/lib/server/db";
import { reply } from "@/lib/server/http";

/** GET: your own made-up staff details. Made on the first visit, and again when your profile changes. */
export const GET = () =>
  reply(async (person) => {
    const table = () => db().from("staff_details");
    const expected = inventStaff(person);
    const [saved] = rows<StaffRow[]>(await table().select("*").eq("virtual_number", person.id));
    const matches = (["workplace", "start_year", "phone"] as const).every((key) => saved?.[key] === expected[key]);
    if (saved && matches) return saved;
    return rows<StaffRow>(await table().upsert(expected, { onConflict: "virtual_number" }).select().single());
  });
