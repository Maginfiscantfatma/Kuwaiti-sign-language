import { handShapes } from "@/data/handShapes";
import { timeSigns, timeWords, type Frame } from "@/data/timeSigns";

const bare = (text: string) => text.replace(/[\u064B-\u0652\u0640]/g, "");

/** Splits a word into its Arabic letters, as typed and without vowel marks. */
export const toLetters = (text: string) => [...bare(text)].filter((c) => /[\u0621-\u064A]/.test(c));

/** The source gives أ the same sign as ا. */
const SAME: Record<string, string> = { "أ": "ا" };
/** The source has no sign for these, so the cartoon shows the closest letter and says so. ء has none and is left out. */
const CLOSEST: Record<string, string> = { "إ": "ا", "آ": "ا", "ى": "ي", "ئ": "ي", "ؤ": "و", "ة": "ه" };

const LETTER_MS = 1000;
const REST: Frame = { ms: 800 };

const shapeOf = (letter: string) => handShapes[SAME[letter] ?? CLOSEST[letter] ?? letter];

/** One moment of the cartoon. `letter` is its place in the word, or "all" for a sign of the whole word. */
export type Step = { word: number; letter?: number | "all"; frame: Frame };
export type Cartoon = { words: string[][]; steps: Step[]; usesClosest: boolean; spells: boolean };

function stepsFor(word: string[], w: number): Step[] {
  const sign = timeWords[word.join("")];
  if (sign) return timeSigns[sign].map((frame) => ({ word: w, letter: "all", frame }));
  return word.flatMap((c, i) => {
    const shape = shapeOf(c);
    return shape ? [{ word: w, letter: i, frame: { right: { shape, x: 6, y: 140, elbow: [-14, 262] }, ms: LETTER_MS } }] : [];
  });
}

/** Spells Arabic text with the hand, using the owner's time signs where there is one. A number stays on screen for a moment. */
function spell(text: string): Cartoon {
  const words = bare(text)
    .split(/[\s:.،؛؟!«»()\-–]+/)
    .map((word) => (/[\u0621-\u064A]/.test(word) ? toLetters(word) : [...word]))
    .filter((word) => word.length > 0);
  const spelled = words.filter((word) => !(word.join("") in timeWords)).flat();
  return {
    words,
    steps: words.flatMap((word, w) => [...stepsFor(word, w), { word: w, frame: REST }]),
    usesClosest: spelled.some((c) => c in CLOSEST),
    spells: spelled.length > 1,
  };
}

/** The cartoon for a sign: a time sign as described, or else the Arabic text spelled. Undefined when nothing can be signed. */
export function cartoonFor(key: string, text?: string): Cartoon | undefined {
  const [group, id] = key.split(":");
  const frames = group === "time" ? timeSigns[id] : undefined;
  if (frames) {
    const steps: Step[] = [...frames, REST].map((frame) => ({ word: 0, frame }));
    return { words: [], steps, usesClosest: false, spells: false };
  }
  const cartoon = text ? spell(text) : undefined;
  return cartoon?.steps.some((s) => s.frame.right) ? cartoon : undefined;
}
