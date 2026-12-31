import type { CSSProperties } from "react";
import { greetingShapes, type ArmPose } from "@/data/greeting";
import { CartoonHand } from "../cartoon/CartoonHand";

const UPPER = 95;
const FORE = 80;
const HAND = 1.5;
/** From the middle of the palm to the wrist. */
const PALM = 26;

/** The same angle, written so the arm takes the short way round. */
const near = (angle: number, middle: number) => angle - 360 * Math.round((angle - middle) / 360);
const turn = (angle: number): CSSProperties => ({ transform: `rotate(${angle}deg)` });

/**
 * A sleeve with a hand that turns at the shoulder, the elbow and the wrist.
 * The outline is a second copy behind the first, so no line crosses the elbow.
 */
export function GreetingArm({ pose, side }: { pose: ArmPose; side: "right" | "left" }) {
  return (
    <g transform={side === "left" ? "translate(400 0) scale(-1 1) translate(118 284)" : "translate(118 284)"}>
      <Sleeve pose={pose} layer="edge" />
      <Sleeve pose={pose} layer="fill" />
    </g>
  );
}

function Sleeve({ pose, layer }: { pose: ArmPose; layer: "edge" | "fill" }) {
  const { shape, upper, fore, hand, size = 1, width = 1, length = 1 } = pose;
  const scale = HAND * size;
  const cuff = layer === "edge" ? "M-24.500 0A24.500 24.500 0 0 1 24.500 0L20.500 77H-20.500Z" : "M-21.500 0A21.500 21.500 0 0 1 21.500 0L17.500 74H-17.500Z";
  return (
    <g className="greeting-part" style={turn(upper)}>
      <path className={`sleeve-${layer}`} strokeWidth={layer === "edge" ? 49 : 43} d={`M0 0V${UPPER}`} />
      <g transform={`translate(0 ${UPPER})`}>
        {/* Between -40 and 320, so the elbow never swings through the body. */}
        <g className="greeting-part" style={turn(near(fore - upper, 140))}>
          {layer === "fill" && (
            <g className="greeting-part" style={{ transform: `translateY(${FORE * length}px)` }}>
              <g className="greeting-part" style={{ transform: `rotate(${near(hand - fore, 180)}deg) translateY(${-PALM * scale}px) scale(${scale * width}, ${scale})` }}>
                {Object.entries(greetingShapes).map(([name, s]) => (
                  <g key={name} className="greeting-shape" style={{ opacity: name === shape ? 1 : 0 }}><CartoonHand shape={s} /></g>
                ))}
              </g>
            </g>
          )}
          <g className="greeting-part" style={{ transform: `scaleY(${length})` }}>
            <path className={`sleeve-${layer}`} d={cuff} />
            {layer === "fill" && <path className="dress-line" d="M-17 63H17" />}
          </g>
        </g>
      </g>
    </g>
  );
}
