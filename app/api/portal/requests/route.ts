import { findAgency, findItem } from "@/data/agencies";
import type { SentRequest } from "@/lib/requests";
import { db, rows } from "@/lib/server/db";
import { ApiError, bodyOf, onlyBoss, reply, textOf } from "@/lib/server/http";

type Row = {
  id: number; virtual_number: string; agency: string; item: string;
  status: SentRequest["status"]; message: string | null; sent_at: string;
};
const toRequest = (r: Row): SentRequest => ({
  id: r.id,
  citizenId: r.virtual_number,
  key: `${r.agency}:${r.item}`,
  status: r.status,
  message: r.message,
  sentAt: Date.parse(r.sent_at),
});

/** GET: your own requests. With ?view=review, the boss gets everything still waiting. */
export const GET = (request: Request) =>
  reply(request, async (person) => {
    const query = db().from("requests").select("*");
    if (new URL(request.url).searchParams.get("view") === "review") {
      onlyBoss(person);
      return rows<Row[]>(await query.eq("status", "review").order("sent_at")).map(toRequest);
    }
    return rows<Row[]>(await query.eq("virtual_number", person.id).order("sent_at", { ascending: false })).map(toRequest);
  });

/** POST { key: "health:r1" }: sends a request, unless the same one is still waiting. */
export const POST = (request: Request) =>
  reply(request, async ({ id }) => {
    const [agencyId, itemId] = textOf((await bodyOf(request)).key, 80).split(":");
    const agency = findAgency(agencyId);
    const item = agency && findItem(agency, itemId);
    if (!item || item.kind !== "request" || item.tool) throw new ApiError(400, "No such request");

    const mine = { virtual_number: id, agency: agencyId, item: itemId };
    const waiting = rows(await db().from("requests").select("id").match({ ...mine, status: "review" }).limit(1));
    if (waiting.length) throw new ApiError(409, "Already waiting for review");
    return toRequest(rows<Row>(await db().from("requests").insert(mine).select().single()));
  });
