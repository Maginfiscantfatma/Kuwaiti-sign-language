/**
 * Splits a word into its Arabic letters. Letters such as ة and أ stay as typed:
 * how the Kuwaiti sign alphabet treats them needs an approved source.
 */
export const toLetters = (text: string) =>
  [...text.replace(/[\u064B-\u0652\u0640]/g, "")].filter((c) => /[\u0621-\u064A]/.test(c));
