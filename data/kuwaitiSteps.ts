import type { Localized } from "@/lib/i18n";

/**
 * Kuwaiti signs described in words, given by the project owner
 * from an approved sign language course.
 *
 * The Arabic is the owner's text with spelling fixes only, and the English is
 * a translation of it. Quoted words are spoken or name the answer, so the test
 * hides them. Do not add details that the owner did not give. A
 * video in clips.ts shows above the words.
 */
type Row = [id: string, ar: string, en: string];

const letters: Row[] = [
  ["ا", "رفع الإبهام واليد تواجه المخاطب.", "Raise the thumb, with the hand facing the viewer."],
  ["أ", "رفع الإبهام واليد تواجه المخاطب.", "Raise the thumb, with the hand facing the viewer."],
  ["ب", "رفع السبابة وراحة القبضة تواجه المخاطب.", "Raise the index finger, with the palm side of the fist facing the viewer."],
  ["ت", "السبابة والوسطى مرفوعتان وراحة القبضة تواجه المخاطب.", "Raise the index and middle fingers, with the palm side of the fist facing the viewer."],
  ["ث", "السبابة والوسطى والبنصر مرفوعة وراحة القبضة تواجه المخاطب.", "Raise the index, middle and ring fingers, with the palm side of the fist facing the viewer."],
  ["ج", "تقويس الأصابع بشكل قوس وإظهار الإبهام تحت الأصابع بشكل واضح.", "Curve the fingers into an arc and show the thumb clearly under them."],
  ["ح", "ثني الأصابع بشكل مستقيم بحيث تشير أطرافها إلى اليسار مع إخفاء الإبهام.", "Bend the fingers in a straight line, with the fingertips pointing to the left, and hide the thumb."],
  ["خ", "ثني الأصابع بشكل مستقيم بحيث تشير أطرافها إلى اليسار وجعل طرف الإبهام يظهر خلف الأصابع.", "Bend the fingers in a straight line, with the fingertips pointing to the left, and let the tip of the thumb show behind them."],
  ["د", "الإبهام والسبابة مستقيمان مع إغلاق باقي الأصابع.", "Keep the thumb and index finger straight and close the other fingers."],
  ["ذ", "الإبهام والسبابة مستقيمان، وتكون الوسطى فوق السبابة ملتصقة بها، مع إغلاق باقي الأصابع.", "Keep the thumb and index finger straight, with the middle finger on top of the index finger and touching it. Close the other fingers."],
  ["ر", "ثني السبابة قليلاً مع إغلاق باقي الأصابع.", "Bend the index finger a little and close the other fingers."],
  ["ز", "ثني السبابة قليلاً والوسطى ملتصقة بها وفوقها مع إغلاق باقي الأصابع.", "Bend the index finger a little, with the middle finger on top of it and touching it. Close the other fingers."],
  ["س", "رفع جميع الأصابع وإظهار راحة الكف للمخاطب.", "Raise all the fingers and show the palm to the viewer."],
  ["ش", "رفع وتفرقة جميع الأصابع وإظهار راحة الكف للمخاطب مع إبقاء الإبهام لاصقاً بجانب الكف.", "Raise and spread all the fingers and show the palm to the viewer. Keep the thumb against the side of the palm."],
  ["ص", "ضم جميع الأصابع وإظهار راحة القبضة للمخاطب.", "Close all the fingers and show the palm side of the fist to the viewer."],
  ["ض", "ضم جميع الأصابع ما عدا الإبهام يكون مبسوطاً، وإظهار راحة القبضة للمخاطب.", "Close all the fingers but keep the thumb extended. Show the palm side of the fist to the viewer."],
  ["ط", "لصق الوسطى بالإبهام وجعل السبابة مستقيمة للأعلى وضم باقي الأصابع.", "Touch the middle finger to the thumb, point the index finger straight up and close the other fingers."],
  ["ظ", "لصق الوسطى بالإبهام مع جعل طرف الإبهام يظهر قليلاً خلف الوسطى، وجعل السبابة مستقيمة للأعلى وضم باقي الأصابع.", "Touch the middle finger to the thumb, with the tip of the thumb showing a little behind the middle finger. Point the index finger straight up and close the other fingers."],
  ["ع", "لصق السبابة والوسطى وبسطهما لليسار وإظهار ظهر اليد للمخاطب مع ضم باقي الأصابع.", "Hold the index and middle fingers together and extend them to the left. Show the back of the hand to the viewer and close the other fingers."],
  ["غ", "لصق السبابة والوسطى وبسطهما لليسار مع إخراج طرف الإبهام فوق السبابة قليلاً وإظهار ظهر اليد للمخاطب وضم باقي الأصابع.", "Hold the index and middle fingers together and extend them to the left, with the tip of the thumb out a little above the index finger. Show the back of the hand to the viewer and close the other fingers."],
  ["ف", "وضع الإبهام تحت السبابة وضم باقي الأصابع.", "Put the thumb under the index finger and close the other fingers."],
  ["ق", "وضع الإبهام تحت السبابة والوسطى وضم باقي الأصابع.", "Put the thumb under the index and middle fingers and close the other fingers."],
  ["ك", "رفع جميع الأصابع للأعلى وإظهار راحة الكف للمخاطب مع وضع الإبهام في منتصف الكف.", "Raise all the fingers and show the palm to the viewer, with the thumb in the middle of the palm."],
  ["ل", "رفع الإبهام للجانب والسبابة للأعلى مع ضم باقي الأصابع.", "Point the thumb to the side and the index finger up, and close the other fingers."],
  ["م", "ضم جميع الأصابع ما عدا الخنصر يُرفع للأعلى، وإظهار راحة القبضة للمخاطب.", "Close all the fingers except the little finger, which points up. Show the palm side of the fist to the viewer."],
  ["ن", "تقويس الإبهام والسبابة كما لو كانا يمسكان كرة كبيرة الحجم، مع إغلاق باقي الأصابع وإظهار راحة اليد للمخاطب.", "Curve the thumb and index finger as if they are holding a large ball. Close the other fingers and show the palm to the viewer."],
  ["ه", "ضم جميع الأصابع قرب بعضها البعض وإظهار أطراف الأصابع وراحة اليد للمخاطب.", "Bring all the fingers close together and show the fingertips and the palm to the viewer."],
  ["و", "تقويس جميع الأصابع وفرد الإبهام بحيث يكون شكل اليد كشكل حرف «الواو».", "Curve all the fingers and extend the thumb, so that the hand looks like the letter “و”."],
  ["ي", "رفع الخنصر والإبهام وإغلاق باقي الأصابع مع إظهار راحة اليد للمخاطب.", "Raise the little finger and the thumb, close the other fingers and show the palm to the viewer."],
];

const times: Row[] = [
  ["time", "الإشارة إلى المعصم بالسبابة مرتين.", "Point to the wrist twice with the index finger."],
  ["late", "جعل اليد اليسار مستقيمة لليمين وكف اليد اليمنى مبسوطة فوق المعصم بشكل عمودي وتحريكها لليمين ببطء.", "Hold the left hand straight toward the right, with the palm of the right hand flat and upright above the wrist. Move the right hand slowly to the right."],
  ["early", "الإشارة إلى المعصم بالسبابة مرتين، ثم قلب كف اليد اليسرى وثني أصابعها قرب جانب الجسد بحيث تشير أطرافها إلى اليسار، وتحريك اليد اليسرى والذراع للوراء.", "Point to the wrist twice with the index finger. Then turn the left palm over and bend its fingers near the side of the body, with the fingertips pointing to the left. Move the left hand and arm back."],
  ["clock-hands", "لصق السبابتين بجانب بعضهما البعض وتحريك السبابة اليسرى لليسار ببطء بعيداً عن السبابة اليمنى الثابتة.", "Hold both index fingers side by side. Slowly move the left one to the left, away from the right one, which stays still."],
  ["seconds", "بسط كف اليد اليمنى بشكل جانبي حيث الخنصر هو ما يراه المخاطب، وضم جميع أصابع اليد اليسرى ما عدا السبابة، حيث جانب قبضة اليد اليسرى ملتصق بكف اليد اليمنى، وتتحرك السبابة للأمام كما لو كانت مستقيمة ثم تؤشر ببطء للمخاطب.", "Hold the right palm flat and sideways, so that the viewer sees the little finger. Close the left hand except for the index finger, with the side of the left fist against the right palm. The index finger moves forward as if straight, then slowly points to the viewer."],
  ["minutes", "لصق السبابة والإبهام ببعضهما البعض وتقريبهما من الشفاه، ونطق كلمة «دقيقة» بعد إبعاد السبابة والإبهام عن الشفاه.", "Touch the index finger and thumb together and bring them near the lips. Say “دقيقة” (minute) after moving them away from the lips."],
  ["hour-1", "الإشارة إلى المعصم بالسبابة، ثم رفع السبابة حيث ظهر اليد ظاهر، وقول «ساعة».", "Point to the wrist with the index finger. Then raise the index finger with the back of the hand showing, and say “ساعة” (hour)."],
  ["hour-2", "الإشارة إلى المعصم بالسبابة مرتين، ثم رفع السبابة والوسطى حيث ظهر اليد ظاهر، وقول «ساعة».", "Point to the wrist twice with the index finger. Then raise the index and middle fingers with the back of the hand showing, and say “ساعة” (hour)."],
  ["hour-3", "الإشارة إلى المعصم بالسبابة مرتين، ثم رفع السبابة والوسطى والبنصر حيث ظهر اليد ظاهر، وقول «ساعة».", "Point to the wrist twice with the index finger. Then raise the index, middle and ring fingers with the back of the hand showing, and say “ساعة” (hour)."],
  ["hour-4", "الإشارة إلى المعصم بالسبابة مرتين، ثم رفع السبابة والوسطى والبنصر والخنصر حيث ظهر اليد ظاهر للمخاطب، وقول «ساعة».", "Point to the wrist twice with the index finger. Then raise the index, middle, ring and little fingers with the back of the hand facing the viewer, and say “ساعة” (hour)."],
  ["hour-5", "الإشارة إلى المعصم بالسبابة مرتين، ثم رفع السبابة والوسطى والبنصر والخنصر والإبهام حيث ظهر اليد ظاهر للمخاطب، وقول «ساعة».", "Point to the wrist twice with the index finger. Then raise all four fingers and the thumb with the back of the hand facing the viewer, and say “ساعة” (hour)."],
  ["hour-6", "الإشارة إلى المعصم بالسبابة مرتين، ثم فرد السبابة للأسفل والإبهام مستقيم، وتمريره كقوس خاطف قرب الجسد.", "Point to the wrist twice with the index finger. Then extend the index finger down with the thumb straight, and sweep it in a quick arc near the body."],
  ["sunrise", "بسط الذراع بشكل مستقيم للأمام ومواجه لليسار، وفتح قبضة اليد اليمنى لفوق أمام وسط الذراع ببطء شديد.", "Extend the arm straight forward, facing left. Very slowly open the right fist upward in front of the middle of the arm."],
  ["dawn", "توجيه القبضة إلى فوق وفتحها بشكل شبه كامل وببطء شديد مع قول كلمة «فجر».", "Point the fist up and open it almost fully, very slowly, while saying “فجر” (dawn)."],
  ["morning", "رفع وفتح القبضة إلى أعلى بسرعة عادية.", "Raise the fist and open it upward at normal speed."],
  ["noon", "الإشارة إلى الأمام والسبابة والإبهامان مرفوعون كعلامة مسدس.", "Point forward, with the index finger and thumbs raised in a pistol shape."],
  ["afternoon", "رفع جميع الأصابع ما عدا الإبهام يوضع في منتصف الكف، ثم يُقلب باطن اليد إلى تحت بشكل قوس صغير حيث يكون ظهر اليد ظاهراً.", "Raise all the fingers and put the thumb in the middle of the palm. Then turn the palm down in a small arc, so that the back of the hand shows."],
];

const keyed = (group: string, rows: Row[]) =>
  rows.map(([id, ar, en]): [string, Localized] => [`${group}:${id}`, { en, ar }]);

export const kuwaitiSteps: ReadonlyMap<string, Localized> = new Map([
  ...keyed("letter", letters),
  ...keyed("time", times),
]);
