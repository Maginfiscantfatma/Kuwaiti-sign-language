import { Hand } from "../Hand";
import { Person } from "../Person";

/** Above the pass mark: smiles and taps index finger to thumb. Below it: frowns, thumb down. */
export function ResultFace({ passed, label }: { passed: boolean; label: string }) {
  return (
    <svg className="result-face" viewBox="0 0 240 240" role="img" aria-label={label}>
      <Person mood={passed ? "happy" : "sad"} />
      {passed ? <TappingHand /> : <ThumbDown />}
    </svg>
  );
}

function TappingHand() {
  const finger = "M8 -10C10 -32 26 -38 34 -22";
  const thumb = "M12 10C28 14 36 2 35 -14";
  return (
    <>
      <path className="arm-sleeve-outline" d="M44 190L36 262" />
      <path className="arm-sleeve" d="M44 190L36 262" />
      <g transform="translate(46 150)">
        <g className="tap-finger">
          <path className="pinch-outline" d={finger} />
          <path className="pinch-fill" d={finger} />
        </g>
        <path className="pinch-outline" d={thumb} />
        <rect className="pinch-palm" x={-18} y={-15} width={33} height={38} rx={10} />
        <path className="pinch-fill" d={thumb} />
        <g className="hand-folded">
          {[-14, -5, 4].map((x) => <rect key={x} x={x - 4} y={-14} width={8.6} height={18} rx={4.2} />)}
        </g>
      </g>
    </>
  );
}

function ThumbDown() {
  return (
    <g className="thumb-down">
      <path className="arm-sleeve-outline" d="M112 176L78 150" />
      <path className="arm-sleeve" d="M112 176L78 150" />
      <g transform="translate(50 146) scale(1.25 -1.25)">
        <Hand shape="thumb" />
      </g>
    </g>
  );
}
