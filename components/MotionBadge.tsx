import type { Motion } from "@/data/signs";

const PATHS: Record<Exclude<Motion, "still">, string> = {
  side: "M-11 0H11M-6 -5L-11 0L-6 5M6 -5L11 0L6 5",
  up: "M0 11V-11M-6 -5L0 -11L6 -5",
  down: "M0 -11V11M-6 5L0 11L6 5",
  circle: "M9 -5A10 10 0 1 0 10 3M10 -12V-4H2",
  tap: "M-3 0A3 3 0 1 0 3 0A3 3 0 1 0 -3 0M-11 0A11 11 0 1 0 11 0A11 11 0 1 0 -11 0",
  forward: "M-4 -4L-11 -11M-11 -5V-11H-5M4 -4L11 -11M5 -11H11V-5M-4 4L-11 11M-11 5V11H-5M4 4L11 11M5 11H11V5",
};

/** Small arrow showing the movement, so it is clear even when nothing is animated. */
export function MotionBadge({ motion }: { motion: Motion }) {
  if (motion === "still") return null;
  return (
    <g className="motion-badge" transform="translate(212 30)">
      <circle r={19} />
      <path d={PATHS[motion]} />
    </g>
  );
}
