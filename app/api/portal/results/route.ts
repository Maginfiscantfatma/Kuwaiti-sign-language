import { levels } from "@/data/levels";
import type { Attempt } from "@/lib/results";
import { db, rows } from "@/lib/server/db";
import { ApiError, bodyOf, reply } from "@/lib/server/http";

type Row = { level: number; score: number; taken_at: string };
const COLUMNS = "level, score, taken_at";
const toAttempt = ({ level, score, taken_at }: Row): Attempt => ({ level, score, at: Date.parse(taken_at) });
const isWhole = (v: unknown, min: number, max: number): v is number =>
  typeof v === "number" && Number.isInteger(v) && v >= min && v <= max;

/** GET: your own test results, oldest first. */
export const GET = (request: Request) =>
  reply(request, async ({ id }) =>
    rows<Row[]>(await db().from("test_results").select(COLUMNS).eq("virtual_number", id).order("taken_at")).map(toAttempt),
  );

/** POST { level, score }: saves a finished test. */
export const POST = (request: Request) =>
  reply(request, async ({ id }) => {
    const { level, score } = await bodyOf(request);
    if (!isWhole(level, 1, levels.length) || !isWhole(score, 0, 100)) throw new ApiError(400, "Bad result");
    const result = { virtual_number: id, level, score };
    return toAttempt(rows<Row>(await db().from("test_results").insert(result).select(COLUMNS).single()));
  });
