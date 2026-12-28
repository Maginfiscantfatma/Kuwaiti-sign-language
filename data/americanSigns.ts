/**
 * American Sign Language pictures on Wikimedia Commons, for the trial only.
 *
 * They fill in when there is no Kuwaiti or Arabic sign. Add a line only when
 * the file's own page says which American sign it shows. Letters stay out:
 * American finger spelling is for the Latin alphabet, not the Arabic one.
 */
export const SOURCE_PAGE = "https://commons.wikimedia.org/wiki/Category:ASL_numbers";

const numbers = Array.from({ length: 10 }, (_, i) => [`number:${i + 1}`, `File:LSQ ${i + 1}.jpg`] as const);

export const americanSigns: ReadonlyMap<string, string> = new Map([
  ["number:0", "File:Asl alphabet gallaudet (zero).svg"],
  ...numbers,
]);
