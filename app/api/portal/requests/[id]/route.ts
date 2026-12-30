import { changeSent } from "@/lib/server/changes";
import { bodyOf, detailTextOf, idOf, reply } from "@/lib/server/http";

/** PATCH { version, details }, or { version, status, message }: see changeSent for who may do what. */
export const PATCH = (request: Request, { params }: { params: Promise<{ id: string }> }) =>
  reply(async (person) =>
    changeSent("requests", idOf((await params).id), person, await bodyOf(request), ({ details }) => ({ details: detailTextOf(details) })),
  );
