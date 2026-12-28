import { connection } from "next/server";
import { fetchWeather, TIME_ZONE, type KuwaitNow } from "@/lib/weather";

/** GET /api/kuwait-now: the current time and weather in Kuwait City. */
export async function GET() {
  await connection(); // Answer each request with the time now, not the time of the build.
  const weather = await fetchWeather();
  const body: KuwaitNow = {
    city: "Kuwait City",
    timeZone: TIME_ZONE,
    time: new Date().toISOString(),
    weather,
  };
  return Response.json(body, { headers: { "Cache-Control": "no-store" } });
}
