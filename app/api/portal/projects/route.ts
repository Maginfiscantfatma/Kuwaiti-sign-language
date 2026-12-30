import type { Project } from "@/lib/projects";
import { db, rows } from "@/lib/server/db";
import { bodyOf, reply, textOf } from "@/lib/server/http";
import { loadSenders } from "@/lib/server/senders";

type Row = {
  id: number; name: string; goal: string; submitted_by: string; status: Project["status"]; message: string | null;
  created_at: string; edited_at: string | null; version: number; project_updates: { id: number; note: string }[];
};
const COLUMNS = "id, name, goal, submitted_by, status, message, created_at, edited_at, version, project_updates (id, note)";
const toProject = (p: Row): Project => ({
  id: p.id,
  name: p.name,
  goal: p.goal,
  submittedBy: p.submitted_by,
  status: p.status,
  message: p.message,
  sentAt: Date.parse(p.created_at),
  editedAt: p.edited_at ? Date.parse(p.edited_at) : null,
  version: p.version,
  updates: p.project_updates.sort((a, b) => a.id - b.id),
});

/** GET: the manager gets every project, everyone else gets their own. Newest first. */
export const GET = () =>
  reply(async ({ id, boss }) => {
    const query = db().from("projects").select(COLUMNS);
    const newestFirst = { ascending: false };
    if (!boss) return rows<Row[]>(await query.eq("submitted_by", id).order("created_at", newestFirst)).map(toProject);
    const senderOf = await loadSenders();
    const all = rows<Row[]>(await query.order("created_at", newestFirst));
    return all.map((p) => ({ ...toProject(p), from: senderOf(p.submitted_by) }));
  });

/** POST { name, goal }: sends a project for review. */
export const POST = (request: Request) =>
  reply(async ({ id }) => {
    const body = await bodyOf(request);
    const project = { name: textOf(body.name, 80), goal: textOf(body.goal, 400), submitted_by: id };
    return rows(await db().from("projects").insert(project).select("id").single());
  });
