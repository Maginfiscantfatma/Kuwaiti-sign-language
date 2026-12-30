import type { CSSProperties } from "react";
import type { Arm, Frame } from "@/data/timeSigns";
import { Person } from "../Person";
import { CartoonArm } from "./CartoonArm";

/** `rest` holds the last place of each hand, for when it is down. */
type Props = { frame: Frame; rest: { right?: Arm; left?: Arm }; beat?: number; pace?: number; label: string };

/** The cartoon person at one moment of a sign. Never mirrored for right-to-left. */
export function CartoonSigner({ frame, rest, beat, pace = 1, label }: Props) {
  const left = frame.left ?? rest.left;
  const right = frame.right ?? rest.right;
  const move = { "--move": `${(frame.move ?? 280) * pace}ms` } as CSSProperties;
  return (
    <svg className="cartoon" viewBox="-56 26 300 206" role="img" aria-label={label} style={move}>
      <Person mood={frame.says ? "talk" : "smile"} />
      {left && <CartoonArm arm={left} side="left" down={!frame.left} />}
      {right && (
        <g className={beat === undefined ? undefined : `cartoon-beat-${beat % 2}`}>
          <CartoonArm arm={right} side="right" down={!frame.right} />
        </g>
      )}
    </svg>
  );
}
