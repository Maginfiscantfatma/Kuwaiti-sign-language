import { photoUrl } from "@/lib/photo";

type Props = { name: string; number: string; photo: string | null; size?: "small" | "large" };

/** A round photo. The first letter of the name is behind it, and shows when there is no photo. */
export function Avatar({ name, number, photo, size = "small" }: Props) {
  const [letter = ""] = name.trim();
  return (
    <span className={`avatar avatar-${size}`} aria-hidden="true">
      {letter.toUpperCase()}
      {/* Private, so it must come straight from our server and not through the image optimizer. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {photo && <img key={photo} src={photoUrl(number, photo)} alt="" loading="lazy" />}
    </span>
  );
}
