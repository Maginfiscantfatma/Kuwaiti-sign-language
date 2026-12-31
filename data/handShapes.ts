/**
 * The cartoon hand for each letter, drawn from the owner's descriptions in
 * kuwaitiSteps.ts. "Left" there is the signer's left, which is the viewer's right.
 *
 * The drawing shows the signer's right hand as the viewer sees it, with the
 * middle of the palm at (0, 0) and the wrist at the bottom. A digit is a line
 * through four points: the knuckle, two joints and the tip.
 *
 * Only draw a letter that has a description. Never guess one.
 */
type Point = [x: number, y: number];
export type Digit = {
  points: [Point, Point, Point, Point];
  /** back: rises from behind the palm. front: lies over it. tip: a tip showing behind the fingers. */
  layer: "tip" | "back" | "front";
  /** Points at the viewer, so its tip looks bigger. */
  near?: boolean;
};
export type HandShape = { palm: [Point, Point, Point, Point]; digits: [Digit, Digit, Digit, Digit, Digit] };

const FACING: HandShape["palm"] = [[-11, -9], [11, -9], [10, 15], [-10, 15]];
const SIDE: HandShape["palm"] = [[-8, -9], [4, -9], [6, 15], [-7, 15]];

const digit = (layer: Digit["layer"], ...points: Digit["points"]): Digit => ({ layer, points });

// Seen from the palm: little finger, ring, middle and index, from left to right.
const KNUCKLES = [-12.9, -4.3, 4.3, 12.9];
const LENGTHS = [23, 30, 33, 29];

function up(i: number, lean = 0): Digit {
  const x = KNUCKLES[i];
  const at = (part: number): Point => [x + lean * part, -10 - (LENGTHS[i] - 4) * part];
  return digit("back", at(0), at(0.4), at(0.75), at(1));
}
const closed = (i: number): Digit => {
  const x = KNUCKLES[i];
  return digit("front", [x, -13], [x, -9], [x, -4], [x, 0]);
};
/** Little finger to index finger: up or closed. */
const fingers = (...isUp: [number, number, number, number]) => isUp.map((x, i) => (x ? up(i) : closed(i)));
const hand = (palm: HandShape["palm"], list: Digit[], thumb: Digit) =>
  ({ palm, digits: [...list, thumb] }) as HandShape;

const THUMB = {
  across: digit("front", [15, 13], [11, 8], [4, 5], [-5, 5]),
  up: digit("back", [12, 10], [20, 0], [23, -14], [23, -30]),
  out: digit("back", [10, 12], [20, 5], [29, -1], [38, -6]),
  side: digit("back", [12, 12], [19, 4], [21, -6], [21, -16]),
  palm: digit("front", [14, 14], [10, 8], [5, 2], [0, -4]),
};

// Seen from the thumb side, with the fingers toward the viewer's right.
const bent = (i: number) => {
  const y = -26 + i * 2.6;
  const x = -7 + i * 1.6;
  return digit("back", [x, -8], [x, y], [x + 17, y], [x + 38 + i, y]);
};
const arc = (i: number) => {
  const x = i * 1.8;
  const y = i * 2.4;
  return digit("back", [-9 + x, -8], [-6 + x, -28 + y], [12 + x, -37 + y], [28 + x, -27 + y]);
};
const loop = (i: number) => {
  const x = i * 1.5;
  const y = i * 2;
  return digit("back", [-9 + x, -8], [-6 + x, -29 + y], [12 + x, -33 + y], [19 + x, -11 + y]);
};
const sideClosed = (i: number): Digit => {
  const y = -9 + (3 - i) * 7.4;
  return digit("front", [-2, y], [3, y], [8, y], [11, y]);
};
/** Fingers toward the viewer's right, with the back of the hand showing. */
const BACK: HandShape["palm"] = [[-9, -10], [12, -10], [12, 10], [-9, 13]];
const across = (y: number) => digit("back", [8, y], [22, y], [34, y], [46, y]);
const hidden = digit("back", [2, 4], [4, 4], [6, 4], [8, 4]);

const LEVEL_INDEX = digit("back", [2, -10], [13, -17], [23, -24], [34, -31]);
const BENT_INDEX = digit("back", [0, -8], [7, -27], [17, -32], [29, -27]);
const OVER_THUMB = digit("back", [0, -8], [9, -19], [21, -22], [33, -16]);
const UNDER_FINGER = digit("back", [2, 11], [13, 5], [23, -4], [31, -7]);

export const handShapes: Record<string, HandShape> = {
  "ا": hand(FACING, fingers(0, 0, 0, 0), THUMB.up),
  "ب": hand(FACING, fingers(0, 0, 0, 1), THUMB.across),
  "ت": hand(FACING, [closed(0), closed(1), up(2, -5), up(3, 6)], THUMB.across),
  "ث": hand(FACING, [closed(0), up(1, -8), up(2), up(3, 8)], THUMB.across),
  "ج": hand(SIDE, [arc(0), arc(1), arc(2), arc(3)], digit("back", [2, 12], [13, 15], [22, 12], [29, 6])),
  "ح": hand(SIDE, [bent(0), bent(1), bent(2), bent(3)], hidden),
  "خ": hand(SIDE, [bent(0), bent(1), bent(2), bent(3)], digit("tip", [12, -16], [14, -24], [15, -30], [16, -37])),
  "د": hand(SIDE, [sideClosed(0), sideClosed(1), sideClosed(2), LEVEL_INDEX], digit("back", [2, 10], [14, 9], [25, 7], [36, 5])),
  "ذ": hand(SIDE, [sideClosed(0), sideClosed(1), digit("back", [-4, -14], [8, -25], [18, -32], [28, -37]), LEVEL_INDEX], digit("back", [2, 10], [14, 9], [25, 7], [36, 5])),
  "ر": hand(SIDE, [sideClosed(0), sideClosed(1), sideClosed(2), BENT_INDEX], digit("front", [2, 13], [6, 6], [9, 0], [10, -6])),
  "ز": hand(SIDE, [sideClosed(0), sideClosed(1), digit("back", [-6, -10], [1, -35], [14, -41], [27, -36]), BENT_INDEX], digit("front", [2, 13], [6, 6], [9, 0], [10, -6])),
  "س": hand(FACING, fingers(1, 1, 1, 1), THUMB.out),
  "ش": hand(FACING, [up(0, -14), up(1, -5), up(2, 5), up(3, 14)], THUMB.side),
  "ص": hand(FACING, fingers(0, 0, 0, 0), THUMB.across),
  "ض": hand(FACING, fingers(0, 0, 0, 0), THUMB.out),
  "ط": hand(SIDE, [sideClosed(0), sideClosed(1), digit("back", [2, -8], [16, -21], [28, -16], [30, -3]), digit("back", [-5, -10], [-5, -24], [-5, -36], [-5, -48])], digit("back", [2, 12], [13, 13], [23, 9], [30, 1])),
  "ظ": hand(SIDE, [sideClosed(0), sideClosed(1), digit("back", [2, -8], [16, -21], [28, -16], [30, -3]), digit("back", [-5, -10], [-5, -24], [-5, -36], [-5, -48])], digit("tip", [2, 12], [16, 13], [30, 4], [39, -10])),
  "ع": hand(BACK, [hidden, hidden, across(1), across(-7)], hidden),
  "غ": hand(BACK, [hidden, hidden, across(1), across(-7)], digit("tip", [2, -4], [8, -10], [14, -15], [20, -20])),
  "ف": hand(SIDE, [sideClosed(0), sideClosed(1), sideClosed(2), OVER_THUMB], UNDER_FINGER),
  "ق": hand(SIDE, [sideClosed(0), sideClosed(1), digit("back", [-6, -10], [3, -26], [19, -31], [32, -25]), OVER_THUMB], UNDER_FINGER),
  "ك": hand(FACING, fingers(1, 1, 1, 1), THUMB.palm),
  "ل": hand(FACING, fingers(0, 0, 0, 1), THUMB.out),
  "م": hand(FACING, fingers(1, 0, 0, 0), THUMB.across),
  "ن": hand(FACING, [closed(0), closed(1), closed(2), digit("back", [11, -10], [13, -29], [26, -38], [39, -31])], digit("back", [11, 11], [23, 14], [34, 9], [41, -2])),
  "ه": hand(FACING, [digit("front", [-12, -8], [-11, -13], [-9, -17], [-7, -20]), digit("front", [-4, -10], [-4, -16], [-3, -21], [-2.5, -25]), digit("front", [4, -10], [4, -16], [4, -21], [3.5, -25]), digit("front", [12, -8], [11, -13], [10, -17], [9, -20])], digit("front", [13, 11], [9, 3], [4, -5], [1, -13])),
  "و": hand(SIDE, [loop(0), loop(1), loop(2), loop(3)], digit("back", [4, 9], [18, 13], [30, 21], [38, 32])),
  "ي": hand(FACING, [up(0, -6), closed(1), closed(2), closed(3)], THUMB.out),
};

// The back of the hand: the same fingers, mirrored. Everything is on one layer, so a fist can open smoothly.
const backUp = (i: number, lean = 0, part = 1): Digit => {
  const { points } = up(i, lean * part);
  return digit("back", ...(points.map(([x, y]) => [-x, -10 + (y + 10) * part]) as Digit["points"]));
};
const knuckle = (i: number): Digit => {
  const x = -KNUCKLES[i];
  return digit("back", [x, -6], [x, -8], [x, -10], [x, -12]);
};
const backFingers = (...isUp: [number, number, number, number]) => isUp.map((x, i) => (x ? backUp(i, [-8, -3, 3, 8][i]) : knuckle(i)));
const BACK_THUMB = {
  hidden: digit("back", [-6, 8], [-8, 5], [-9, 2], [-9, -1]),
  out: digit("back", [-10, 12], [-20, 5], [-29, -1], [-38, -6]),
};
const EDGE: HandShape["palm"] = [[-3, -9], [3, -9], [3, 15], [-3, 15]];
const flatEdge = (x: number, top: number) => digit("back", [x, -8], [x, -20], [x, -32], [x, top]);
const AT_VIEWER: Digit = { ...digit("front", [11, -9], [11, -9.5], [11.5, -9.5], [11.5, -9]), near: true };

/** Hands for the time signs in timeSigns.ts. */
/** An open hand with the fingers together, for the greeting on the sign in screen. */
export const openPalm = hand(FACING, fingers(1, 1, 1, 1), THUMB.side);

const tucked = (i: number): Digit => {
  const y = -5 + (3 - i) * 6;
  return digit("front", [-5, y], [-3, y], [-1, y], [1, y]);
};
/** The index finger and thumb make a half circle, open to the side. The other fingers are closed. */
export const sideArc = hand(SIDE, [tucked(0), tucked(1), tucked(2), digit("front", [9, -14], [16, -23], [24, -28], [35, -29])], digit("front", [9, 6], [16, 15], [24, 20], [35, 21]));
/** Holds one side of something wide. The other hand holds the other side, so the fingers must not meet. */
const onSide = (i: number) => digit("back", [-7 + i * 1.6, -8], [-7 + i * 1.8, -22 + i], [-3 + i * 2, -34 + i * 2], [6 + i * 2, -43 + i * 3]);
export const bothHold = hand(SIDE, [onSide(3), onSide(2), onSide(1), onSide(0)], digit("front", [3, 10], [12, 5], [18, -2], [22, -11]));

export const timeHands = {
  point: hand(FACING, fingers(0, 0, 0, 1), THUMB.across),
  /** The index finger points straight at the viewer, so only its tip shows. */
  atViewer: hand(FACING, [closed(0), closed(1), closed(2), AT_VIEWER], THUMB.across),
  gun: hand(FACING, [closed(0), closed(1), closed(2), AT_VIEWER], THUMB.up),
  down: hand(FACING, [knuckle(3), knuckle(2), knuckle(1), digit("back", [-12, 10], [-12, 24], [-12, 36], [-12, 48])], digit("back", [8, 10], [20, 10], [30, 9], [40, 8])),
  pinch: hand(SIDE, [sideClosed(0), sideClosed(1), sideClosed(2), digit("back", [0, -8], [10, -24], [22, -26], [30, -15])], digit("back", [2, 11], [13, 6], [23, -2], [30, -11])),
  edge: hand(EDGE, [flatEdge(1.5, -40), flatEdge(0.5, -44), flatEdge(-0.5, -44), flatEdge(-1.5, -40)], digit("back", [2, 10], [5, 4], [6, -3], [6, -10])),
  backFist: hand(FACING, backFingers(0, 0, 0, 0), BACK_THUMB.hidden),
  backAlmost: hand(FACING, [backUp(0, -9, 0.7), backUp(1, -3, 0.7), backUp(2, 3, 0.7), backUp(3, 9, 0.7)], digit("back", [-10, 12], [-18, 4], [-23, -4], [-26, -12])),
  palmBent: hand(FACING, KNUCKLES.map((x) => digit("front", [x, -13], [x, -23], [x, -26], [x, -19])), THUMB.side),
  backFlat: hand(FACING, [backUp(0), backUp(1), backUp(2), backUp(3)], BACK_THUMB.hidden),
  back1: hand(FACING, backFingers(0, 0, 0, 1), BACK_THUMB.hidden),
  back2: hand(FACING, backFingers(0, 0, 1, 1), BACK_THUMB.hidden),
  back3: hand(FACING, backFingers(0, 1, 1, 1), BACK_THUMB.hidden),
  back4: hand(FACING, backFingers(1, 1, 1, 1), BACK_THUMB.hidden),
  back5: hand(FACING, backFingers(1, 1, 1, 1), BACK_THUMB.out),
};
