import { bothHold, openPalm, sideArc, timeHands, type HandShape } from "./handShapes";

/**
 * The welcome on the sign in screen, drawn from the owner's description:
 * a military salute, a half circle of the index finger and thumb on the right of
 * the chest, the index finger pointing up, then both hands take something from
 * above the head and give it to the person in front.
 * Left and right are his own, so his right hand is on the viewer's left.
 */
export const greetingShapes = { flat: openPalm, arc: sideArc, point: timeHands.point, hold: bothHold } satisfies Record<string, HandShape>;

/** Angles are clockwise from "hanging down", as the viewer sees his right arm. The left arm is the same, mirrored. */
export type ArmPose = {
  shape: keyof typeof greetingShapes;
  upper: number;
  fore: number;
  /** Where the fingers point: 0 is up. */
  hand: number;
  /** Bigger when it comes toward the viewer. */
  size?: number;
  /** Less than 1 when the hand is turned partly away. */
  width?: number;
  /** How long the forearm looks. Less than 1 when it points at the viewer. */
  length?: number;
};
export type GreetingPose = { right: ArmPose; left: ArmPose; move: number; hold: number };

const down: ArmPose = { shape: "flat", upper: 8, fore: 4, hand: 184, width: 0.7 };
const salute: ArmPose = { shape: "flat", upper: 100, fore: 220, hand: 40, width: 0.64 };
const onChest: ArmPose = { shape: "arc", upper: 20, fore: 218, hand: 10, length: 0.66 };
const pointUp: ArmPose = { shape: "point", upper: 61, fore: 198, hand: 0 };
const above: ArmPose = { shape: "hold", upper: 169, fore: 199, hand: 0 };
const lower: ArmPose = { shape: "hold", upper: 100, fore: 250, hand: 0, size: 1.15 };
const give: ArmPose = { shape: "hold", upper: 10, fore: 205, hand: -8, size: 1.8, length: 0.3 };

export const greetingPoses: GreetingPose[] = [
  { right: down, left: down, move: 800, hold: 500 },
  { right: salute, left: down, move: 700, hold: 1100 },
  { right: onChest, left: down, move: 750, hold: 1200 },
  { right: pointUp, left: down, move: 700, hold: 1200 },
  { right: above, left: above, move: 900, hold: 700 },
  { right: lower, left: lower, move: 450, hold: 0 },
  { right: give, left: give, move: 750, hold: 1400 },
];
/** The pose he keeps when he is not moving. */
export const SALUTE = 1;
