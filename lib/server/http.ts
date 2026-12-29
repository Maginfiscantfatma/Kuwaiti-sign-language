import "server-only";
import { isManager } from "@/lib/people";

export class ApiError extends Error {
  constructor(
    readonly status: number,
    message: string,
  ) {
    super(message);
  }
}

export type Person = { id: string; boss: boolean };

/**
 * Who is asking.
 *
 * DEMO ONLY: this trusts the virtual number the browser sends, so anyone can
 * claim any number. When real sign in is built, change this one function to
 * read the verified user. Every rule below it already depends on the answer.
 */
function whoIs(request: Request): Person {
  const id = request.headers.get("x-virtual-number") ?? "";
  if (!/^\d{3}$/.test(id)) throw new ApiError(401, "Sign in first");
  return { id, boss: isManager({ id }) };
}

/** Runs a route for the signed-in person and turns problems into clear replies. */
export async function reply(request: Request, work: (person: Person) => Promise<unknown>) {
  try {
    return Response.json(await work(whoIs(request)), { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    if (error instanceof ApiError) return Response.json({ error: error.message }, { status: error.status });
    console.error("Database request failed:", error instanceof Error ? error.message : error);
    return Response.json({ error: "The database did not answer" }, { status: 502 });
  }
}

export async function bodyOf(request: Request): Promise<Record<string, unknown>> {
  const body: unknown = await request.json().catch(() => null);
  if (typeof body !== "object" || body === null || Array.isArray(body)) throw new ApiError(400, "Bad request");
  return body as Record<string, unknown>;
}

/** Trimmed text of a sensible length. */
export function textOf(value: unknown, max: number) {
  const text = typeof value === "string" ? value.trim() : "";
  if (!text || text.length > max) throw new ApiError(400, "Text is missing or too long");
  return text;
}

export function idOf(value: string) {
  const id = Number(value);
  if (!Number.isSafeInteger(id) || id < 1) throw new ApiError(404, "Not found");
  return id;
}

export function onlyBoss({ boss }: Person) {
  if (!boss) throw new ApiError(403, "Only the manager can do this");
}

/** The boss's answer. Rejecting needs a reason. */
export function decisionOf(body: Record<string, unknown>, { id }: Person) {
  const { status } = body;
  if (status !== "accepted" && status !== "rejected") throw new ApiError(400, "Accept or reject");
  const message = status === "accepted" && !body.message ? null : textOf(body.message, 400);
  return { status, message, reviewed_by: id };
}
