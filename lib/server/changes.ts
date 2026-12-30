import "server-only";
import { isOpen } from "@/lib/review";
import { db, rows } from "./db";
import { ApiError, decisionOf, onlyBoss } from "./http";
import type { Person } from "./person";

type Table = "requests" | "projects";
type Body = Record<string, unknown>;
type Row = { status: string; version: number; owner: string };

const OWNER = { requests: "virtual_number", projects: "submitted_by" } as const;

/**
 * Changes one request or project. This is the only place that decides who may do what:
 * - { status: "accepted" | "rejected", message }: the manager, while it is waiting.
 * - { status: "done" }: the manager, for an accepted project.
 * - { status: "withdrawn" }: the person who sent it. It stays saved.
 * - anything else is an edit by the person who sent it. It goes back to the manager.
 */
export async function changeSent(table: Table, id: number, person: Person, body: Body, readEdit: (body: Body) => object) {
  const [row] = rows<Row[]>(await db().from(table).select(`status, version, owner:${OWNER[table]}`).eq("id", id));
  const mine = row?.owner === person.id;
  // The same answer for a wrong number and for someone else's, so nobody can look around.
  if (!row || (!mine && !person.boss)) throw new ApiError(404, "Not found");
  if (body.version !== row.version) throw new ApiError(409, "It has changed. Read it again.");

  const change = changeFor(table, row, mine, person, body, readEdit);
  const saved = rows(
    await db().from(table).update({ ...change, version: row.version + 1 }).match({ id, version: row.version }).select("id"),
  );
  if (!saved.length) throw new ApiError(409, "It has changed. Read it again.");
  return { ok: true };
}

function changeFor(table: Table, { status }: Row, mine: boolean, person: Person, body: Body, readEdit: (body: Body) => object) {
  if (body.status === "accepted" || body.status === "rejected") {
    onlyBoss(person);
    if (status !== "review") throw new ApiError(409, "Already decided");
    return decisionOf(body, person);
  }
  if (body.status === "done" && table === "projects") {
    onlyBoss(person);
    if (status !== "accepted") throw new ApiError(409, "Not accepted");
    return { status: "done" };
  }
  if (!mine) throw new ApiError(403, "Only the sender can do this");
  if (!isOpen(status)) throw new ApiError(409, "It is closed");
  if (body.status === "withdrawn") return { status: "withdrawn" };
  if (body.status !== undefined) throw new ApiError(400, "No such status");
  return { ...readEdit(body), status: "review", message: null, reviewed_by: null, edited_at: new Date().toISOString() };
}
