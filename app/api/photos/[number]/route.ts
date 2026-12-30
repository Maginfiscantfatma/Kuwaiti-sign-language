import { reply } from "@/lib/server/http";
import { readPhoto } from "@/lib/server/photos";

/** GET: a person's photo, for that person and the manager only. The browser keeps no copy. */
export const GET = (_: Request, { params }: RouteContext<"/api/photos/[number]">) =>
  reply(async (person) => {
    const photo = await readPhoto(person, (await params).number);
    return new Response(photo, {
      headers: { "Content-Type": "image/jpeg", "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff" },
    });
  });
