import type { Arm } from "@/data/timeSigns";
import { CartoonHand } from "./CartoonHand";

const WRIST = 26;

/** A forearm and its hand. The left hand is the right one mirrored. */
export function CartoonArm({ arm, side, down }: { arm: Arm; side: "right" | "left"; down?: boolean }) {
  const { shape, x, y, turn = 0, size = 1.55, elbow } = arm;
  const angle = (turn * Math.PI) / 180;
  const wrist = [x - Math.sin(angle) * WRIST * size, y + Math.cos(angle) * WRIST * size];
  const cuff = [wrist[0] + (elbow[0] - wrist[0]) * 0.4, wrist[1] + (elbow[1] - wrist[1]) * 0.4];
  const from = ([a, b]: number[]) => `M${a.toFixed(1)} ${b.toFixed(1)}L${elbow.join(" ")}`;
  return (
    <g className={`cartoon-arm${down ? " is-down" : ""}`}>
      <path className="arm-outline" d={from(wrist)} />
      <path className="arm-skin" d={from(wrist)} />
      <path className="arm-sleeve-outline" d={from(cuff)} />
      <path className="arm-sleeve" d={from(cuff)} />
      <g className="cartoon-place" style={{ transform: `translate(${x}px, ${y}px) rotate(${turn}deg) scale(${side === "left" ? -size : size}, ${size})` }}>
        <CartoonHand shape={shape} />
      </g>
    </g>
  );
}
