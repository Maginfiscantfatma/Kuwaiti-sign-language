import type { Project } from "@/lib/projects";
import { db, rows } from "@/lib/server/db";
import { bodyOf, reply, textOf } from "@/lib/server/http";

type Row = {
  id: number; name: string; goal: string; submitted_by: string;
  status: Project["status"]; message: string | null; project_updates: { id: number; note: string }[];
};
const toProject = (p: Row): Project => ({
  id: p.id,
  name: p.name,
  goal: p.goal,
  submittedBy: p.submitted_by,
  status: p.status,
  message: p.message,
  updates: p.project_updates.sort((a, b) => a.id - b.id),
});

/** GET: the boss gets every project, everyone else gets their own. */
export const GET = (request: Request) =>
  reply(request, async ({ id, boss }) => {
    const query = db().from("projects").select("id, name, goal, submitted_by, status, message, project_updates (id, note)");
    const allowed = boss ? query : query.eq("submitted_by", id);
    return rows<Row[]>(await allowed.order("created_at", { ascending: false })).map(toProject);
  });

/** POST { name, goal }: sends a project for review. */
export const POST = (request: Request) =>
  reply(request, async ({ id }) => {
    const body = await bodyOf(request);
    const project = { name: textOf(body.name, 80), goal: textOf(body.goal, 400), submitted_by: id };
    return rows(await db().from("projects").insert(project).select("id").single());
  });
