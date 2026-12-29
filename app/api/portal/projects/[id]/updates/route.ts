import { db, rows } from "@/lib/server/db";
import { ApiError, bodyOf, idOf, reply, textOf } from "@/lib/server/http";

/** POST { note }: only the person who sent an accepted project adds updates to it. */
export const POST = (request: Request, { params }: { params: Promise<{ id: string }> }) =>
  reply(request, async (person) => {
    const id = idOf((await params).id);
    const note = textOf((await bodyOf(request)).note, 400);
    const mine = { id, submitted_by: person.id, status: "accepted" };
    if (!rows(await db().from("projects").select("id").match(mine)).length) throw new ApiError(404, "Not found");
    return rows(await db().from("project_updates").insert({ project_id: id, note }).select("id").single());
  });
