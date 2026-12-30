import "server-only";
import { randomUUID } from "node:crypto";
import { MAX_PHOTO_BYTES } from "@/lib/photo";
import { db } from "./db";
import { ApiError } from "./errors";
import type { Person } from "./person";

/** The private bucket. It has no public address, so every photo goes through our server. */
const bucket = () => db().storage.from("profile-photos");
const fileOf = (accountId: string, photo: string) => `${accountId}/${photo}.jpg`;
type Failed = { error: { message: string } | null };
const check = ({ error }: Failed) => {
  if (error) throw new Error(error.message);
};

const setPhoto = async (accountId: string, photo: string | null) =>
  check(await db().from("profiles").update({ photo }).eq("id", accountId));

/** Deletes a photo that is no longer shown. A failure here must not undo the change. */
async function drop(accountId: string, photo: string | null) {
  if (!photo) return;
  const { error } = await bucket().remove([fileOf(accountId, photo)]);
  if (error) console.error("An old photo was not deleted:", error.message);
}

/** The JPEG in the request, or an error when it is something else or too big. */
export async function photoOf(request: Request) {
  if (Number(request.headers.get("content-length")) > MAX_PHOTO_BYTES) throw new ApiError(413, "The photo is too big");
  const bytes = new Uint8Array(await request.arrayBuffer());
  if (bytes.length > MAX_PHOTO_BYTES) throw new ApiError(413, "The photo is too big");
  if (bytes[0] !== 0xff || bytes[1] !== 0xd8 || bytes[2] !== 0xff) throw new ApiError(400, "Send a JPEG photo");
  return bytes;
}

export async function savePhoto({ accountId, photo: old }: Person, bytes: Uint8Array) {
  const photo = randomUUID();
  check(await bucket().upload(fileOf(accountId, photo), bytes, { contentType: "image/jpeg" }));
  try {
    await setPhoto(accountId, photo);
  } catch (error) {
    await drop(accountId, photo);
    throw error;
  }
  await drop(accountId, old);
}

export async function removePhoto({ accountId, photo }: Person) {
  await setPhoto(accountId, null);
  await drop(accountId, photo);
}

/** Before an account is deleted: removes every photo it ever had. */
export async function removeAllPhotos(accountId: string) {
  const { data, error } = await bucket().list(accountId);
  if (error) throw new Error(error.message);
  if (data.length) check(await bucket().remove(data.map(({ name }) => `${accountId}/${name}`)));
}

/** Only for the person in the photo and the manager. Everyone else is told there is none. */
export async function readPhoto(person: Person, number: string) {
  const missing = new ApiError(404, "No photo");
  if (person.id !== number && !person.boss) throw missing;
  const { data, error } = await db().from("profiles").select("id, photo").eq("virtual_number", number);
  if (error) throw new Error(error.message);
  const [owner] = data as { id: string; photo: string | null }[];
  if (!owner?.photo) throw missing;
  const file = await bucket().download(fileOf(owner.id, owner.photo));
  if (file.error) throw missing;
  return file.data;
}
