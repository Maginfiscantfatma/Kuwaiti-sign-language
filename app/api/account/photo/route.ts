import { reply } from "@/lib/server/http";
import { photoOf, removePhoto, savePhoto } from "@/lib/server/photos";

/** PUT: saves your own photo in place of the old one. */
export const PUT = (request: Request) =>
  reply(async (person) => {
    await savePhoto(person, await photoOf(request));
    return { ok: true };
  });

/** DELETE: removes your own photo. */
export const DELETE = () =>
  reply(async (person) => {
    await removePhoto(person);
    return { ok: true };
  });
