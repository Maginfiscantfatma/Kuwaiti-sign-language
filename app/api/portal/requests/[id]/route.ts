import { db, rows } from "@/lib/server/db";
import { ApiError, bodyOf, decisionOf, idOf, onlyBoss, reply } from "@/lib/server/http";

/** PATCH { status, message }: the boss decides a request that is still waiting. */
export const PATCH = (request: Request, { params }: { params: Promise<{ id: string }> }) =>
  reply(request, async (person) => {
    onlyBoss(person);
    const id = idOf((await params).id);
    const decision = decisionOf(await bodyOf(request), person);
    const changed = rows(await db().from("requests").update(decision).match({ id, status: "review" }).select("id"));
    if (!changed.length) throw new ApiError(409, "Already decided");
    return { ok: true };
  });
