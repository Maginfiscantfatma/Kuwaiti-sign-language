import type { NextRequest } from "next/server";
import { americanSigns } from "@/data/americanSigns";
import { fetchAslSigns, type AslReply } from "@/lib/asl";

/**
 * GET /api/asl               every American sign we have
 * GET /api/asl?key=number:5  one sign
 */
export async function GET(request: NextRequest) {
  const key = request.nextUrl.searchParams.get("key");
  if (key !== null && !americanSigns.has(key)) {
    return Response.json({ error: "No American sign for this key" }, { status: 404 });
  }
  const all = await fetchAslSigns();
  if (!all) return Response.json({ error: "The sign source did not answer" }, { status: 502 });

  const signs = key === null ? all : all.filter((sign) => sign.key === key);
  if (key !== null && !signs.length) {
    return Response.json({ error: "This sign is not available now" }, { status: 404 });
  }
  const body: AslReply = { language: "american", trialOnly: true, signs };
  return Response.json(body);
}
