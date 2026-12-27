/** Makes search forgiving: ignores case, Arabic vowel marks, and common letter variants. */
export const normalize = (text: string) =>
  text
    .trim()
    .toLowerCase()
    .replace(/[\u064B-\u0652\u0640]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي");
