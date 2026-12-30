type Props = { src: string; label: string; onError?: () => void };

/** Plays a sign video in a loop without sound, or shows a picture. */
export function SignPlayer({ src, label, onError }: Props) {
  if (/\.(mp4|webm)$/i.test(src)) {
    return <video src={src} aria-label={label} autoPlay loop muted playsInline controls onError={onError} />;
  }
  // Small pictures in many shapes, so the plain element is enough.
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={label} referrerPolicy="no-referrer" onError={onError} />;
}
