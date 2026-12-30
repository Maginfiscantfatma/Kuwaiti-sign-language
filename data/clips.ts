/**
 * Sign recordings and pictures.
 *
 * RULES
 * - Kuwaiti Sign Language always comes first: a video here, the written
 *   explanation in kuwaitiSteps.ts, or both together.
 * - When nothing can be spelled either, Arabic Sign Language may stand in. The site
 *   labels it as Arabic, not Kuwaiti.
 * - Never guess a sign. Every entry needs a real source that allows its use.
 *   The cartoon only makes the letters and times described in kuwaitiSteps.ts
 *   (handShapes.ts, timeSigns.ts), and spells every other word.
 * - American Sign Language is never used.
 *
 * To add one: put the video or picture in `public/signs`, then add a line to
 * the right list, such as
 *   "letter:ب": { src: "/signs/letter-ba.mp4", credit: "Recorded by …, with permission" },
 * A Kuwaiti video shows above the written explanation in kuwaitiSteps.ts.
 *
 * Keys:
 *   agency:<agency id>            the agency's name
 *   item:<agency id>:<item id>    the question or request
 *   answer:<agency id>:<item id>  the answer or request status
 *   letter:<letter>  number:<0-10>  pronoun:<id>  job:<id>  phrase:<id>
 *   time:<id>
 */
export type SignMedia = { src: string; credit: string };
type SignList = Record<string, SignMedia | undefined>;

/** Approved by a Deaf Kuwaiti signer or an official Kuwaiti source. */
export const kuwaitiSigns: SignList = {};

/** Stand-ins from a published Arabic Sign Language source. */
export const arabicSigns: SignList = {};

export function findSignMedia(key: string) {
  const kuwaiti = kuwaitiSigns[key];
  if (kuwaiti) return { ...kuwaiti, language: "kuwaiti" as const };
  const arabic = arabicSigns[key];
  return arabic ? { ...arabic, language: "arabic" as const } : undefined;
}
