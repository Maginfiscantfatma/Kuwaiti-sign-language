import { motions, places, shapes, type Place, type Sign } from "@/data/signs";
import type { Locale } from "@/lib/i18n";
import { Hand } from "./Hand";
import { MotionBadge } from "./MotionBadge";

// Palm centre and hand tilt for each place, in the 240 x 240 drawing.
const SPOTS: Record<Place, { x: number; y: number; tilt: number }> = {
  forehead: { x: 72, y: 78, tilt: 18 },
  chin: { x: 106, y: 126, tilt: 10 },
  chest: { x: 116, y: 188, tilt: 14 },
  shoulder: { x: 168, y: 168, tilt: 16 },
  space: { x: 44, y: 138, tilt: -4 },
};
const ELBOW = { x: 34, y: 262 };

export const describeSign = (sign: Sign, lang: Locale) =>
  [shapes[sign.shape][lang], places[sign.place][lang], motions[sign.motion][lang]].join(
    lang === "ar" ? "، " : ", ",
  );

/** Draws a person making the sign. The drawing is never mirrored for right-to-left. */
export function Signer({ sign, lang }: { sign: Sign; lang: Locale }) {
  const { x, y, tilt } = SPOTS[sign.place];
  const cuff = { x: x + (ELBOW.x - x) * 0.3, y: y + (ELBOW.y - y) * 0.3 };

  return (
    <svg className="signer" viewBox="0 0 240 240" role="img" aria-label={describeSign(sign, lang)}>
      <path className="signer-hair" d="M80 82C76 30 164 30 160 82L156 98H84Z" />
      <path className="signer-skin" d="M107 100H133V136H107Z" />
      <ellipse className="signer-skin" cx={120} cy={80} rx={34} ry={39} />
      <path className="signer-hair" d="M83 76C80 34 160 34 157 76C140 70 126 64 118 56C110 65 98 73 83 76Z" />
      <path className="signer-face" d="M103 80V83M137 80V83M109 99Q120 107 131 99" />
      <path className="signer-body" d="M42 244C42 168 62 144 102 136Q120 150 138 136C178 144 198 168 198 244Z" />
      <g className={`signer-arm move-${sign.motion}`} style={{ transformOrigin: `${x}px ${y}px` }}>
        <path className="arm-outline" d={`M${x} ${y}L${ELBOW.x} ${ELBOW.y}`} />
        <path className="arm-skin" d={`M${x} ${y}L${ELBOW.x} ${ELBOW.y}`} />
        <path className="arm-sleeve-outline" d={`M${cuff.x} ${cuff.y}L${ELBOW.x} ${ELBOW.y}`} />
        <path className="arm-sleeve" d={`M${cuff.x} ${cuff.y}L${ELBOW.x} ${ELBOW.y}`} />
        <g transform={`translate(${x} ${y}) rotate(${tilt})`}>
          <Hand shape={sign.shape} />
        </g>
      </g>
      <MotionBadge motion={sign.motion} />
    </svg>
  );
}
