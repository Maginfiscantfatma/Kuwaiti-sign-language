/**
 * Sign recordings and pictures.
 *
 * RULES
 * - Kuwaiti Sign Language always comes first: a recording here, or the written
 *   explanation in kuwaitiSteps.ts.
 * - When there is no Kuwaiti sign, Arabic Sign Language may stand in. The site
 *   labels it as Arabic, not Kuwaiti.
 * - Never draw, guess or generate a sign. Every entry needs a real source that
 *   allows its use.
 * - American Sign Language is the last choice, for the trial only. Those signs
 *   are in americanSigns.ts and arrive through /api/asl.
 *
 * To add one: put the video or picture in `public/signs`, then add a line to
 * the right list, such as
 *   "letter:ب": { src: "/signs/letter-ba.jpg", credit: "Dataset name, CC BY 4.0" },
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
