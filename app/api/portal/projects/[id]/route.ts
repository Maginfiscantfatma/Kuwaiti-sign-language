import { db, rows } from "@/lib/server/db";
import { ApiError, bodyOf, decisionOf, idOf, onlyBoss, reply } from "@/lib/server/http";

/** PATCH { status, message }: the boss decides a waiting project, or marks an accepted one as done. */
export const PATCH = (request: Request, { params }: { params: Promise<{ id: string }> }) =>
  reply(request, async (person) => {
    onlyBoss(person);
    const id = idOf((await params).id);
    const body = await bodyOf(request);
    const finish = body.status === "done";
    const change = finish ? { status: "done" } : decisionOf(body, person);
    const from = finish ? "accepted" : "review";
    const changed = rows(await db().from("projects").update(change).match({ id, status: from }).select("id"));
    if (!changed.length) throw new ApiError(409, "Already decided");
    return { ok: true };
  });
