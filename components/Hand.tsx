import type { Shape } from "@/data/signs";

type Finger = { x: number; length: number; spread: number };

// Little finger to index finger, left to right: the signer's right palm faces the viewer.
const FINGERS: Finger[] = [
  { x: -12.9, length: 23, spread: -20 },
  { x: -4.3, length: 30, spread: -7 },
  { x: 4.3, length: 33, spread: 5 },
  { x: 12.9, length: 29, spread: 17 },
];

type Pose = { up: [boolean, boolean, boolean, boolean]; thumb: "in" | "out" | "up" | "beside"; spread: number };

const POSES: Record<Shape, Pose> = {
  fist: { up: [false, false, false, false], thumb: "in", spread: 0 },
  point: { up: [false, false, false, true], thumb: "in", spread: 0 },
  two: { up: [false, false, true, true], thumb: "in", spread: 1 },
  three: { up: [false, true, true, true], thumb: "in", spread: 1 },
  four: { up: [true, true, true, true], thumb: "in", spread: 0.8 },
  open: { up: [true, true, true, true], thumb: "out", spread: 1 },
  flat: { up: [true, true, true, true], thumb: "beside", spread: 0 },
  thumb: { up: [false, false, false, false], thumb: "up", spread: 0 },
  pinky: { up: [true, false, false, false], thumb: "in", spread: 0.4 },
  el: { up: [false, false, false, true], thumb: "out", spread: 0 },
  call: { up: [true, false, false, false], thumb: "out", spread: 1 },
};

const THUMB = {
  out: "rotate(62 13 8)",
  up: "translate(-3 -2) rotate(6 13 8)",
  beside: "translate(3 0) rotate(16 13 8)",
};

/** A right hand drawn around its palm centre at (0, 0). */
export function Hand({ shape }: { shape: Shape }) {
  const { up, thumb, spread } = POSES[shape];

  const silhouette = (
    <>
      {FINGERS.map((f, i) =>
        up[i] ? (
          <rect
            key={f.x}
            x={f.x - 4.3}
            y={-10 - f.length}
            width={8.6}
            height={f.length + 12}
            rx={4.3}
            transform={`rotate(${f.spread * spread} ${f.x} -6)`}
          />
        ) : null,
      )}
      {thumb !== "in" && (
        <rect
          x={8.5}
          y={thumb === "up" ? -34 : -24}
          width={thumb === "up" ? 11 : 9.5}
          height={thumb === "up" ? 46 : 36}
          rx={4.7}
          transform={THUMB[thumb]}
        />
      )}
      <rect className="hand-palm" x={-17.2} y={-15} width={34.4} height={36} rx={9} />
    </>
  );

  return (
    <g className="hand">
      <g className="hand-outline">{silhouette}</g>
      <g className="hand-fill">{silhouette}</g>
      <g className="hand-folded">
        {FINGERS.map((f, i) => {
          if (up[i]) return null;
          // In a thumbs-up the fist is seen from the side, so the fingers stack.
          return thumb === "up" ? (
            <rect key={f.x} x={-19} y={-14 + i * 8.6} width={25} height={8.6} rx={4.2} />
          ) : (
            <rect key={f.x} x={f.x - 4.3} y={-16} width={8.6} height={17} rx={4.2} />
          );
        })}
        {thumb === "in" && (
          <rect x={-7} y={1} width={24} height={9} rx={4.5} transform="rotate(-8 6 6)" />
        )}
      </g>
    </g>
  );
}
