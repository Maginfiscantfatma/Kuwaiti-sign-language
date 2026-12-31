import "server-only";
import { cleanDetails, cleanEmail, cleanPassword, wrongDetails, type Details } from "@/lib/account";
import { MAX_DETAILS } from "@/lib/review";
import { ApiError } from "./errors";
import { getPerson, type Person } from "./person";

export { ApiError };

/** A ready answer, such as a photo. `instanceof` misses it when Next.js has replaced the Response class while running. */
const isResponse = (value: unknown): value is Response => Object.prototype.toString.call(value) === "[object Response]";

/** Runs a route for anyone, sends what it gives back, and turns problems into clear replies. */
export async function replyToAnyone(work: () => Promise<unknown>) {
  try {
    const result = await work();
    if (isResponse(result)) return result;
    return Response.json(result, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    if (error instanceof ApiError) return Response.json({ error: error.message }, { status: error.status });
    console.error("Database request failed:", error instanceof Error ? error.message : error);
    return Response.json({ error: "The database did not answer" }, { status: 502 });
  }
}

/** Runs a route for the signed-in person only. */
export const reply = (work: (person: Person) => Promise<unknown>) =>
  replyToAnyone(async () => {
    const person = await getPerson();
    if (!person) throw new ApiError(401, "Sign in first");
    return work(person);
  });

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

/** The details of a request. They may be left empty. */
export const detailTextOf = (value: unknown) => (typeof value === "string" && !value.trim() || value === undefined ? null : textOf(value, MAX_DETAILS));

/** Name, department, date of birth and phone, checked again on the server. */
export function detailsOf(body: Record<string, unknown>): Details {
  const read = (key: keyof Details) => (typeof body[key] === "string" ? body[key] : "");
  const details = cleanDetails({ name: read("name"), department: read("department"), dob: read("dob"), phone: read("phone") });
  const wrong = wrongDetails(details);
  if (wrong.length) throw new ApiError(400, `Check: ${wrong.join(", ")}`);
  return details;
}

/** An email and password as typed, tidied. Empty when missing. */
export const emailOf = (value: unknown) => (typeof value === "string" ? cleanEmail(value) : "");
export const passwordOf = (value: unknown) => (typeof value === "string" ? cleanPassword(value) : "");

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
