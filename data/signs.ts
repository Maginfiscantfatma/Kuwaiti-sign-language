/**
 * MADE-UP SAMPLE DATA. These are not real Kuwaiti signs.
 * Replace them with signs reviewed by Deaf Kuwaiti signers.
 *
 * Each sign is a hand shape + a place + a movement. The drawing and the
 * written instructions are both produced from those three values.
 * Keep every shape + place pair unique so quiz answers can be told apart.
 */
import type { Localized } from "@/lib/i18n";

export const shapes = {
  fist: { en: "Closed fist", ar: "قبضة مغلقة" },
  point: { en: "Index finger up", ar: "السبابة مرفوعة" },
  two: { en: "Index and middle fingers up", ar: "السبابة والوسطى مرفوعتان" },
  three: { en: "Three middle fingers up", ar: "الأصابع الثلاثة الوسطى مرفوعة" },
  four: { en: "Four fingers up, thumb folded", ar: "أربعة أصابع مرفوعة والإبهام مطوي" },
  open: { en: "All five fingers spread", ar: "الأصابع الخمسة مفرودة ومتباعدة" },
  flat: { en: "Flat hand, fingers together", ar: "يد مبسوطة والأصابع متلاصقة" },
  thumb: { en: "Thumb up, fingers folded", ar: "الإبهام مرفوع والأصابع مطوية" },
  pinky: { en: "Little finger up", ar: "الخنصر مرفوع" },
  el: { en: "Thumb and index finger out", ar: "الإبهام والسبابة ممدودان" },
  call: { en: "Thumb and little finger out", ar: "الإبهام والخنصر ممدودان" },
} satisfies Record<string, Localized>;

export const places = {
  forehead: { en: "Beside the forehead", ar: "بجانب الجبين" },
  chin: { en: "In front of the chin", ar: "أمام الذقن" },
  chest: { en: "In front of the chest", ar: "أمام الصدر" },
  shoulder: { en: "At the opposite shoulder", ar: "عند الكتف المقابل" },
  space: { en: "Out to the side", ar: "إلى جانب الجسم" },
} satisfies Record<string, Localized>;

export const motions = {
  still: { en: "Hold it still", ar: "أبقِ اليد ثابتة" },
  side: { en: "Move side to side", ar: "حرّك اليد يميناً ويساراً" },
  up: { en: "Move up", ar: "حرّك اليد إلى الأعلى" },
  down: { en: "Move down", ar: "حرّك اليد إلى الأسفل" },
  circle: { en: "Move in a small circle", ar: "حرّك اليد في دائرة صغيرة" },
  tap: { en: "Tap twice", ar: "انقر مرتين" },
  forward: { en: "Move forward, away from you", ar: "حرّك اليد إلى الأمام بعيداً عنك" },
} satisfies Record<string, Localized>;

export type Shape = keyof typeof shapes;
export type Place = keyof typeof places;
export type Motion = keyof typeof motions;

export type Sign = {
  id: string;
  topic: string;
  word: Localized;
  shape: Shape;
  place: Place;
  motion: Motion;
};

export type Topic = { id: string; name: Localized; signs: Sign[] };

type Row = [id: string, en: string, ar: string, Shape, Place, Motion];

const topic = (id: string, en: string, ar: string, rows: Row[]): Topic => ({
  id,
  name: { en, ar },
  signs: rows.map(([signId, wordEn, wordAr, shape, place, motion]) => ({
    id: signId,
    topic: id,
    word: { en: wordEn, ar: wordAr },
    shape,
    place,
    motion,
  })),
});

export const topics: Topic[] = [
  topic("greetings", "Greetings", "التحيات", [
    ["hello", "Hello", "هلا", "open", "forehead", "side"],
    ["thank-you", "Thank you", "شكراً", "flat", "chin", "forward"],
    ["please", "Please", "لو سمحت", "flat", "chest", "circle"],
    ["sorry", "Sorry", "آسف", "fist", "chest", "circle"],
    ["yes", "Yes", "نعم", "thumb", "space", "down"],
    ["no", "No", "لا", "pinky", "space", "side"],
  ]),
  topic("family", "Family", "العائلة", [
    ["mother", "Mother", "أم", "open", "chin", "tap"],
    ["father", "Father", "أب", "thumb", "forehead", "tap"],
    ["brother", "Brother", "أخ", "two", "shoulder", "tap"],
    ["sister", "Sister", "أخت", "two", "chin", "tap"],
    ["grandmother", "Grandmother", "جدة", "call", "chin", "down"],
    ["baby", "Baby", "طفل رضيع", "flat", "shoulder", "side"],
  ]),
  topic("numbers", "Numbers", "الأرقام", [
    ["zero", "Zero", "صفر", "fist", "space", "still"],
    ["one", "One", "واحد", "point", "space", "still"],
    ["two", "Two", "اثنان", "two", "space", "still"],
    ["three", "Three", "ثلاثة", "three", "space", "still"],
    ["four", "Four", "أربعة", "four", "space", "still"],
    ["five", "Five", "خمسة", "open", "space", "still"],
  ]),
  topic("food", "Food and drink", "الطعام والشراب", [
    ["water", "Water", "ماء", "three", "chin", "tap"],
    ["tea", "Tea", "شاي", "pinky", "chin", "up"],
    ["coffee", "Coffee", "قهوة", "el", "chin", "circle"],
    ["rice", "Rice", "رز", "fist", "chin", "up"],
    ["fish", "Fish", "سمك", "flat", "space", "side"],
    ["dates", "Dates", "تمر", "point", "chin", "tap"],
  ]),
  topic("places", "Places", "الأماكن", [
    ["home", "Home", "بيت", "flat", "forehead", "down"],
    ["school", "School", "مدرسة", "point", "forehead", "tap"],
    ["sea", "Sea", "بحر", "four", "chest", "side"],
    ["market", "Market", "سوق", "call", "chest", "side"],
    ["hospital", "Hospital", "مستشفى", "el", "shoulder", "down"],
    ["mosque", "Mosque", "مسجد", "pinky", "forehead", "up"],
  ]),
];

export const allSigns = topics.flatMap((t) => t.signs);
export const findTopic = (id: string) => topics.find((t) => t.id === id);
export const findSign = (id: string) => allSigns.find((s) => s.id === id);
