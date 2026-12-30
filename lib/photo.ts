/** Photos are saved as small squares, so they load fast. */
export const PHOTO_SIDE = 400;
export const MAX_PHOTO_BYTES = 512 * 1024;
const MAX_PICKED_BYTES = 20 * 1024 * 1024;

/** Where a photo is served. The server checks who is asking. */
export const photoUrl = (number: string, photo: string) => `/api/photos/${number}?v=${photo}`;

/**
 * Cuts the middle square out of a picture and makes it small, in the browser.
 * The new file has none of the hidden details, such as the place it was taken.
 * Null when the file is not a picture this browser can open.
 */
export async function squarePhoto(file: File): Promise<Blob | null> {
  if (file.size > MAX_PICKED_BYTES) return null;
  const picture = await createImageBitmap(file).catch(() => null);
  if (!picture) return null;
  const { width, height } = picture;
  const side = Math.min(width, height);
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = PHOTO_SIDE;
  const pen = canvas.getContext("2d");
  if (!pen) return null;
  pen.fillStyle = "#fff";
  pen.fillRect(0, 0, PHOTO_SIDE, PHOTO_SIDE);
  pen.imageSmoothingQuality = "high";
  pen.drawImage(picture, (width - side) / 2, (height - side) / 2, side, side, 0, 0, PHOTO_SIDE, PHOTO_SIDE);
  picture.close();
  return new Promise((done) => canvas.toBlob(done, "image/jpeg", 0.88));
}
