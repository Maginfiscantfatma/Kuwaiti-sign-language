import { timeHands as h, handShapes, type HandShape } from "./handShapes";

/**
 * The cartoon's movements for the time signs, drawn from the owner's
 * descriptions in kuwaitiSteps.ts. Left and right are the signer's own, so the
 * signer's right hand is on the viewer's left. Only draw a sign that has a
 * description there. Never guess one.
 */
export type Arm = {
  shape: HandShape;
  /** Middle of the palm in the drawing. */
  x: number;
  y: number;
  /** Degrees clockwise, as the viewer sees it. */
  turn?: number;
  size?: number;
  elbow: [x: number, y: number];
};
/** One moment: where the hands go, how long the move takes, and how long until the next one. */
export type Frame = { right?: Arm; left?: Arm; ms: number; move?: number; says?: boolean };

const QUICK = 220;
const arm = (shape: HandShape, x: number, y: number, turn: number, elbow: Arm["elbow"], size = 1.2): Arm => ({ shape, x, y, turn, elbow, size });

/** The left forearm lies in front of the body, so its wrist can be pointed at. */
const wrist = arm(h.backFist, 60, 192, -90, [206, 212]);
const tapNear = arm(h.point, 66, 142, 128, [-24, 206]);
const tapOn = arm(h.point, 73, 152, 128, [-24, 208]);
const tap: Frame[] = [
  { left: wrist, right: tapNear, ms: 500, move: 380 },
  { left: wrist, right: tapOn, ms: 380, move: QUICK },
];
const tapTwice = [...tap, { left: wrist, right: tapNear, ms: 300, move: QUICK }, { left: wrist, right: tapOn, ms: 450, move: QUICK }];

const aside = (shape: HandShape, y = 128) => arm(shape, 10, y, 0, [-10, 250], 1.4);
const hours = (shape: HandShape, taps: Frame[]): Frame[] => [...taps, { right: aside(shape), ms: 1700, move: 450, says: true }];

const front = (shape: HandShape, x: number, side: 1 | -1): Arm => arm(shape, x, 158, 0, [120 - side * 84, 232]);
const palmSide = arm(h.edge, 78, 158, 0, [20, 236]);
const handGun = { right: arm(h.gun, 74, 168, 0, [28, 236]), left: arm(h.gun, 166, 168, 0, [212, 236]) };
const longArm = arm(h.backFlat, 194, 178, 90, [140, 196], 1.1);
const overArm = (shape: HandShape) => arm(shape, 142, 138, 0, [86, 222]);

export const timeSigns: Record<string, Frame[]> = {
  time: tapTwice,
  late: [
    { left: wrist, right: arm(h.edge, 98, 140, 0, [10, 214]), ms: 900, move: 450 },
    { left: wrist, right: arm(h.edge, 34, 140, 0, [-28, 222]), ms: 2200, move: 1700 },
  ],
  early: [
    ...tapTwice,
    { left: arm(h.palmBent, 172, 186, 90, [128, 226]), ms: 900, move: 500 },
    { left: arm(h.palmBent, 200, 158, 86, [156, 212], 1.05), ms: 1200, move: 650 },
  ],
  "clock-hands": [
    { right: front(h.point, 102, 1), left: front(h.point, 138, -1), ms: 1000, move: 450 },
    { right: front(h.point, 102, 1), left: front(h.point, 204, -1), ms: 2300, move: 1800 },
  ],
  seconds: [
    { right: palmSide, left: arm(h.point, 108, 162, 0, [200, 236]), ms: 1000, move: 450 },
    { right: palmSide, left: arm(h.atViewer, 108, 162, 0, [200, 236]), ms: 2000, move: 1300 },
  ],
  minutes: [
    { right: arm(h.pinch, 82, 124, 18, [18, 224]), ms: 900, move: 450 },
    { right: arm(h.pinch, 36, 150, 6, [2, 246]), ms: 1500, move: 500, says: true },
  ],
  "hour-1": hours(h.back1, tap),
  "hour-2": hours(h.back2, tapTwice),
  "hour-3": hours(h.back3, tapTwice),
  "hour-4": hours(h.back4, tapTwice),
  "hour-5": hours(h.back5, tapTwice),
  "hour-6": [
    ...tapTwice,
    { right: arm(h.down, 122, 150, 0, [44, 178]), ms: 550, move: 400 },
    { right: arm(h.down, 74, 172, 14, [10, 196]), ms: 160, move: 160 },
    { right: arm(h.down, 24, 146, 32, [-30, 190]), ms: 1000, move: 180 },
  ],
  sunrise: [
    { left: longArm, right: overArm(h.backFist), ms: 900, move: 450 },
    { left: longArm, right: overArm(h.back5), ms: 3000, move: 2400 },
  ],
  dawn: [
    { right: aside(h.backFist), ms: 900, move: 450 },
    { right: aside(h.backAlmost), ms: 3000, move: 2400, says: true },
  ],
  morning: [
    { right: aside(h.backFist, 172), ms: 700, move: 400 },
    { right: aside(h.back5, 118), ms: 1300, move: 500 },
  ],
  noon: [{ ...handGun, ms: 1800, move: 450 }],
  afternoon: [
    { right: aside(handShapes["ك"]), ms: 1100, move: 450 },
    { right: arm(h.back4, 34, 122, 50, [-10, 232], 1.4), ms: 260, move: 260 },
    { right: arm(h.back4, 44, 156, 100, [-24, 214], 1.4), ms: 1200, move: 300 },
  ],
};

/** Words inside a sentence that use a time sign. The hours stay out: "ساعة" there does not always mean one hour. */
export const timeWords: Record<string, string> = {
  "وقت": "time", "الوقت": "time", "متأخر": "late", "مبكر": "early", "الثواني": "seconds", "الدقائق": "minutes",
  "الفجر": "dawn", "الشروق": "sunrise", "الصباح": "morning", "صباحا": "morning", "الظهر": "noon", "ظهرا": "noon", "العصر": "afternoon",
};
