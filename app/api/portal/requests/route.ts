import { findAgency, findItem } from "@/data/agencies";
import type { SentRequest } from "@/lib/requests";
import { db, rows } from "@/lib/server/db";
import { ApiError, bodyOf, detailTextOf, onlyBoss, reply, textOf } from "@/lib/server/http";
import { loadSenders } from "@/lib/server/senders";

type Row = {
  id: number; virtual_number: string; agency: string; item: string; details: string | null;
  status: SentRequest["status"]; message: string | null; sent_at: string; edited_at: string | null; version: number;
};
const toRequest = (r: Row): SentRequest => ({
  id: r.id,
  citizenId: r.virtual_number,
  key: `${r.agency}:${r.item}`,
  details: r.details ?? "",
  status: r.status,
  message: r.message,
  sentAt: Date.parse(r.sent_at),
  editedAt: r.edited_at ? Date.parse(r.edited_at) : null,
  version: r.version,
});

/** GET: your own requests, newest first. With ?view=all, the manager gets everyone's. */
export const GET = (request: Request) =>
  reply(async (person) => {
    const query = db().from("requests").select("*");
    if (new URL(request.url).searchParams.get("view") === "all") {
      onlyBoss(person);
      const senderOf = await loadSenders();
      const all = rows<Row[]>(await query.order("sent_at", { ascending: false }));
      return all.map((r) => ({ ...toRequest(r), from: senderOf(r.virtual_number) }));
    }
    return rows<Row[]>(await query.eq("virtual_number", person.id).order("sent_at", { ascending: false })).map(toRequest);
  });

/** POST { key: "health:r1", details }: sends a request, unless the same one is still waiting. */
export const POST = (request: Request) =>
  reply(async ({ id }) => {
    const body = await bodyOf(request);
    const [agencyId, itemId] = textOf(body.key, 80).split(":");
    const agency = findAgency(agencyId);
    const item = agency && findItem(agency, itemId);
    if (!item || item.kind !== "request" || item.tool) throw new ApiError(400, "No such request");

    const details = detailTextOf(body.details);
    const mine = { virtual_number: id, agency: agencyId, item: itemId };
    const waiting = rows(await db().from("requests").select("id").match({ ...mine, status: "review" }).limit(1));
    if (waiting.length) throw new ApiError(409, "Already waiting for review");
    return toRequest(rows<Row>(await db().from("requests").insert({ ...mine, details }).select().single()));
  });
