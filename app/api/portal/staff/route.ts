import { inventStaff, type StaffRow } from "@/lib/citizenRecord";
import { db, rows } from "@/lib/server/db";
import { reply } from "@/lib/server/http";

/** GET: your own made-up staff details. The first visit creates them. */
export const GET = (request: Request) =>
  reply(request, async ({ id }) => {
    const find = () => db().from("staff_details").select("*").eq("virtual_number", id);
    const [found] = rows<StaffRow[]>(await find());
    if (found) return found;
    const { error } = await db()
      .from("staff_details")
      .upsert(inventStaff(id), { onConflict: "virtual_number", ignoreDuplicates: true });
    if (error) throw new Error(error.message);
    return rows<StaffRow[]>(await find())[0];
  });
