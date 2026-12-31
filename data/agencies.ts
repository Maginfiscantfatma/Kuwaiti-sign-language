/**
 * MADE-UP SAMPLE DATA. These are virtual agencies. The answers are not real
 * government information.
 */
import type { Localized } from "@/lib/i18n";
import type { IconName } from "@/components/Icon";

export type Tool =
  | "levels" | "times" | "speller" | "test" | "results"
  | "hired" | "job" | "salary" | "retirement" | "bonus" | "profile"
  | "project-new" | "project-edit" | "project-track" | "project-done";

export type Item = {
  id: string;
  kind: "question" | "request";
  label: Localized;
  answer?: Localized;
  tool?: Tool;
};

export type Agency = {
  id: string;
  name: Localized;
  icon: IconName;
  items: Item[];
};

type Text = [en: string, ar: string];
type Question = [...Text, answerEn: string, answerAr: string];

const say = ([en, ar]: Text): Localized => ({ en, ar });
const tool = (id: Tool, kind: Item["kind"], ...text: Text): Item => ({ id, kind, tool: id, label: say(text) });
const questions = (rows: Question[]): Item[] =>
  rows.map(([en, ar, answerEn, answerAr], i) => ({
    id: `q${i + 1}`,
    kind: "question",
    label: { en, ar },
    answer: { en: answerEn, ar: answerAr },
  }));
const requests = (rows: Text[]): Item[] =>
  rows.map((text, i) => ({ id: `r${i + 1}`, kind: "request", label: say(text) }));

const agency = (id: string, name: Text, icon: IconName, asks: Question[], wants: Text[]): Agency => ({
  id,
  name: say(name),
  icon,
  items: [...questions(asks), ...requests(wants)],
});

/** The Deaf reference. Its signs always stay on the screen. */
export const REFERENCE = "deaf-reference";

export const agencies: Agency[] = [
  {
    id: REFERENCE,
    name: say(["Deaf and Mute Reference", "مرجع الصم والبكم"]),
    icon: "hand",
    items: [
      tool("levels", "question", "Sign language reference for Deaf people", "مرجع لغة الإشارة لفئة الصم"),
      tool("times", "question", "Times in sign language", "الأوقات بلغة الإشارة"),
      tool("speller", "question", "Spell a word in the Kuwaiti sign alphabet", "تحويل الكلمة إلى تهجئة بأبجدية لغة الإشارة الكويتية"),
      tool("test", "question", "Kuwaiti sign language ability test", "اختبار قدرات لغة الإشارة الكويتية"),
      tool("results", "question", "Results and progress", "النتائج ومتابعة التقدم"),
      ...requests([
        ["Book a sign language interpreter", "حجز مترجم لغة إشارة"],
        ["Join a sign language course", "التسجيل في دورة لغة إشارة"],
        ["Get a level certificate", "إصدار شهادة مستوى"],
        ["Suggest a missing sign", "اقتراح إشارة ناقصة"],
      ]),
    ],
  },
  {
    id: "staff-bureau",
    name: say(["Staff Bureau for the Deaf", "ديوان الموظفين للصم"]),
    icon: "badge",
    items: [
      tool("hired", "question", "Have I been appointed?", "هل تم تعييني؟"),
      tool("job", "question", "What is my current virtual job?", "ما هي وظيفتي الافتراضية الحالية؟"),
      tool("salary", "question", "How much is my salary?", "كم راتبي؟"),
      tool("retirement", "question", "When can I retire?", "متى يحق لي التقاعد؟"),
      tool("bonus", "question", "How much will my virtual end-of-service bonus be?", "كم ستكون مكافأة نهاية الخدمة الافتراضية؟"),
      tool("profile", "question", "My virtual details", "بيانات المواطن الافتراضية"),
      ...requests([
        ["Annual leave", "طلب إجازة دورية"],
        ["Salary certificate", "طلب شهادة راتب"],
        ["Transfer to another workplace", "طلب نقل إلى جهة عمل أخرى"],
        ["Join a training course", "طلب الالتحاق بدورة تدريبية"],
        ["Apply for a job", "تقديم على وظيفة"],
      ]),
    ],
  },
  {
    id: "projects",
    name: say(["Projects for Deaf people", "متابعة المشاريع المخصصة لفئة الصم"]),
    icon: "clipboard",
    items: [
      ...questions([
        ["Who can open this section?", "من يحق له الاطلاع على هذا القسم؟", "You see your own projects. Only the manager sees them all.", "ترى مشاريعك أنت فقط. المدير وحده يرى كل المشاريع."],
        ["How long does a review take?", "كم تستغرق دراسة المشروع؟", "A virtual review takes 10 working days.", "تستغرق الدراسة الافتراضية ١٠ أيام عمل."],
        ["Can I update my project?", "هل يمكنني تحديث مشروعي؟", "Yes, after it is accepted. The name and goal stay as they were approved.", "نعم، بعد قبوله. يبقى الاسم والهدف كما تمت الموافقة عليهما."],
        ["Why might a project be rejected?", "لماذا قد يُرفض المشروع؟", "The reason is written beside each rejected project in “Track requests”.", "يُكتب سبب الرفض بجانب كل مشروع مرفوض في «متابعة الطلب»."],
      ]),
      tool("project-new", "request", "Request a new project for Deaf people", "تقديم طلب لإنشاء مشروع لفئة الصم"),
      tool("project-edit", "request", "Add an update to an accepted project", "إضافة تحديث على مشروع مقبول"),
      tool("project-track", "request", "Track requests", "متابعة الطلب"),
      tool("project-done", "request", "Finished projects", "قائمة المشاريع التي تم الانتهاء منها"),
    ],
  },
  agency("health", ["Virtual Health Agency", "جهة الصحة الافتراضية"], "heart", [
    ["How do I book an appointment?", "كيف أحجز موعداً؟", "Choose “Book a clinic appointment”, then wait for a written reply.", "اختر «حجز موعد في العيادة» ثم انتظر الرد المكتوب."],
    ["Is there an interpreter at the clinic?", "هل يوجد مترجم إشارة في العيادة؟", "Yes. Ask for one two days before the visit.", "نعم. اطلبه قبل الموعد بيومين."],
    ["When are test results ready?", "متى تظهر نتائج التحاليل؟", "After 3 working days.", "بعد ٣ أيام عمل."],
    ["What are the clinic hours?", "ما هي أوقات عمل العيادة؟", "8 am to 2 pm, Sunday to Thursday.", "من ٨ صباحاً إلى ٢ ظهراً، من الأحد إلى الخميس."],
  ], [["Book a clinic appointment", "حجز موعد في العيادة"], ["Medical report", "طلب تقرير طبي"], ["Hearing aid", "طلب سماعة طبية"], ["Renew a health file", "تجديد الملف الصحي"]]),
  agency("education", ["Virtual Education Agency", "جهة التعليم الافتراضية"], "book", [
    ["When does registration open?", "متى يفتح التسجيل؟", "On the first day of the virtual month of May.", "في أول يوم من شهر مايو الافتراضي."],
    ["Are lessons signed?", "هل الدروس مترجمة بلغة الإشارة؟", "Yes, every virtual class has an interpreter.", "نعم، في كل فصل افتراضي مترجم إشارة."],
    ["Which papers do I need?", "ما الأوراق المطلوبة؟", "The virtual ID and the last certificate.", "البطاقة الافتراضية وآخر شهادة دراسية."],
    ["Can adults go back to study?", "هل يمكن للكبار إكمال الدراسة؟", "Yes, in the evening classes.", "نعم، في الفصول المسائية."],
  ], [["Register a student", "تسجيل طالب"], ["Transfer to another school", "نقل إلى مدرسة أخرى"], ["Copy of a certificate", "نسخة من الشهادة"], ["Interpreter for exams", "مترجم إشارة للاختبارات"]]),
  agency("housing", ["Virtual Housing Agency", "جهة الإسكان الافتراضية"], "house", [
    ["What is my turn on the list?", "ما هو دوري في القائمة؟", "Your turn appears in the status of your housing request.", "يظهر دورك في حالة طلب السكن."],
    ["Can I change the area?", "هل يمكنني تغيير المنطقة؟", "Yes, once before the house is assigned.", "نعم، مرة واحدة قبل التخصيص."],
    ["Are there homes with light alarms?", "هل توجد منازل بأجهزة تنبيه ضوئية؟", "Yes. Add a light alarm request.", "نعم. قدّم طلب جهاز تنبيه ضوئي."],
    ["Who can apply?", "من يحق له التقديم؟", "Any virtual citizen registered in this demo.", "أي مواطن افتراضي مسجل في هذه التجربة."],
  ], [["Housing request", "طلب سكن"], ["Rent allowance", "طلب بدل إيجار"], ["Light alarm for the home", "جهاز تنبيه ضوئي للمنزل"], ["Home repair", "طلب ترميم منزل"]]),
  agency("social", ["Virtual Social Affairs Agency", "جهة الشؤون الاجتماعية الافتراضية"], "people", [
    ["Who can get support?", "من يستحق المساعدة؟", "Families with a low virtual income.", "الأسر ذات الدخل الافتراضي المنخفض."],
    ["When is support paid?", "متى تُصرف المساعدة؟", "On day 20 of each month.", "في يوم ٢٠ من كل شهر."],
    ["How do I update family details?", "كيف أحدّث بيانات الأسرة؟", "Send the “Update family file” request.", "قدّم طلب «تحديث ملف الأسرة»."],
    ["Can I meet a social worker?", "هل يمكنني مقابلة أخصائي اجتماعي؟", "Yes, with an interpreter present.", "نعم، بحضور مترجم إشارة."],
  ], [["Monthly support", "طلب مساعدة شهرية"], ["Update family file", "تحديث ملف الأسرة"], ["Meet a social worker", "مقابلة أخصائي اجتماعي"], ["Join a Deaf club", "الانضمام إلى نادٍ للصم"]]),
  agency("disability", ["Virtual Disability Services", "جهة خدمات ذوي الإعاقة الافتراضية"], "ear", [
    ["How do I get a disability card?", "كيف أحصل على بطاقة إعاقة؟", "Send the request with a virtual hearing report.", "قدّم الطلب مع تقرير سمع افتراضي."],
    ["How long is the card valid?", "ما مدة صلاحية البطاقة؟", "5 virtual years.", "٥ سنوات افتراضية."],
    ["What does the card give me?", "ما مزايا البطاقة؟", "Priority service and an interpreter.", "أولوية في الخدمة ومترجم إشارة."],
    ["Where is the hearing test?", "أين يتم فحص السمع؟", "At virtual centre number 2.", "في المركز الافتراضي رقم ٢."],
  ], [["New disability card", "إصدار بطاقة إعاقة"], ["Renew the card", "تجديد البطاقة"], ["Hearing test", "طلب فحص سمع"], ["Assistive device", "طلب جهاز مساعد"]]),
  agency("traffic", ["Virtual Traffic Agency", "جهة المرور الافتراضية"], "car", [
    ["Can a Deaf person get a licence?", "هل يحق للأصم الحصول على رخصة قيادة؟", "In this demo, yes, after the driving test.", "في هذه التجربة نعم، بعد اجتياز اختبار القيادة."],
    ["How do I see my fines?", "كيف أعرف مخالفاتي؟", "Send the “List of fines” request.", "قدّم طلب «كشف المخالفات»."],
    ["When does my licence end?", "متى تنتهي رخصتي؟", "The date is on your virtual licence.", "التاريخ مكتوب على رخصتك الافتراضية."],
    ["Is the theory test signed?", "هل الاختبار النظري بلغة الإشارة؟", "Yes, choose the interpreter option when you book.", "نعم، اختر وجود مترجم عند الحجز."],
  ], [["New driving licence", "إصدار رخصة قيادة"], ["Renew a licence", "تجديد رخصة القيادة"], ["List of fines", "كشف المخالفات"], ["Renew car registration", "تجديد دفتر المركبة"]]),
  agency("utilities", ["Virtual Electricity and Water", "جهة الكهرباء والماء الافتراضية"], "bolt", [
    ["How much is my bill?", "كم فاتورتي؟", "The sample bill is 12 dinars.", "قيمة الفاتورة التجريبية ١٢ ديناراً."],
    ["How do I report a power cut?", "كيف أبلغ عن انقطاع الكهرباء؟", "Send a written “Report a power cut” request.", "قدّم بلاغاً مكتوباً من «بلاغ انقطاع الكهرباء»."],
    ["Can I pay in parts?", "هل يمكنني تقسيط المبلغ؟", "Yes, over 3 virtual months.", "نعم، على ٣ أشهر افتراضية."],
    ["When is the meter read?", "متى تتم قراءة العداد؟", "In the first week of each month.", "في الأسبوع الأول من كل شهر."],
  ], [["Report a power cut", "بلاغ انقطاع الكهرباء"], ["New meter", "طلب عداد جديد"], ["Pay in parts", "طلب تقسيط"], ["Water leak", "بلاغ تسرب مياه"]]),
  agency("identity", ["Virtual Identity Agency", "جهة البطاقات الافتراضية"], "card", [
    ["When does my card end?", "متى تنتهي بطاقتي؟", "Your virtual card is valid for 5 years.", "بطاقتك الافتراضية صالحة لمدة ٥ سنوات."],
    ["How do I change my address?", "كيف أغيّر عنواني؟", "Send the “Change address” request.", "قدّم طلب «تغيير العنوان»."],
    ["What if I lose my card?", "ماذا أفعل إذا ضاعت بطاقتي؟", "Ask for a replacement card.", "قدّم طلب بدل فاقد."],
    ["Where do I collect the card?", "من أين أستلم البطاقة؟", "From virtual machine number 4.", "من الجهاز الافتراضي رقم ٤."],
  ], [["Renew the card", "تجديد البطاقة"], ["Replace a lost card", "بدل فاقد"], ["Change address", "تغيير العنوان"], ["Update the photo", "تحديث الصورة"]]),
  agency("justice", ["Virtual Justice Agency", "جهة العدل الافتراضية"], "scale", [
    ["When is my hearing?", "متى موعد جلستي؟", "The date appears in the status of your case request.", "يظهر الموعد في حالة طلب متابعة القضية."],
    ["Is there an interpreter in court?", "هل يوجد مترجم إشارة في الجلسة؟", "Yes, it is free in this demo.", "نعم، وهو مجاني في هذه التجربة."],
    ["How do I make a power of attorney?", "كيف أعمل توكيلاً؟", "Send the request, then attend with your virtual ID.", "قدّم الطلب ثم احضر ومعك البطاقة الافتراضية."],
    ["How do I get a marriage paper?", "كيف أحصل على وثيقة زواج؟", "Ask for a copy from this page.", "اطلب نسخة من هذه الصفحة."],
  ], [["Power of attorney", "طلب توكيل"], ["Copy of a marriage paper", "نسخة من وثيقة الزواج"], ["Court interpreter", "طلب مترجم للجلسة"], ["Follow a case", "متابعة قضية"]]),
  agency("commerce", ["Virtual Commerce Agency", "جهة التجارة الافتراضية"], "shop", [
    ["How do I open a small shop?", "كيف أفتح مشروعاً صغيراً؟", "Reserve a name, then ask for a licence.", "احجز الاسم التجاري ثم اطلب الترخيص."],
    ["How much is the licence?", "كم رسوم الترخيص؟", "The sample fee is 10 dinars.", "الرسوم التجريبية ١٠ دنانير."],
    ["How do I complain about a shop?", "كيف أشتكي على محل؟", "Send a written complaint with a photo of the receipt.", "قدّم شكوى مكتوبة مع صورة الفاتورة."],
    ["Can I work from home?", "هل يمكنني العمل من المنزل؟", "Yes, with a home business licence.", "نعم، بترخيص عمل منزلي."],
  ], [["Business licence", "طلب ترخيص تجاري"], ["Reserve a business name", "حجز اسم تجاري"], ["Complaint about a shop", "شكوى على محل"], ["Home business licence", "ترخيص عمل منزلي"]]),
  agency("labour", ["Virtual Labour Agency", "جهة القوى العاملة الافتراضية"], "tools", [
    ["Are there jobs for Deaf people?", "هل توجد وظائف للصم؟", "Yes. There are 25 virtual jobs now.", "نعم. توجد الآن ٢٥ وظيفة افتراضية."],
    ["What are my working hours?", "كم ساعات عملي؟", "7 hours a day in this demo.", "٧ ساعات يومياً في هذه التجربة."],
    ["My pay is late. What can I do?", "تأخر راتبي، ماذا أفعل؟", "Send a “Late pay complaint”.", "قدّم «شكوى تأخر راتب»."],
    ["Who explains my contract?", "من يشرح لي عقد العمل؟", "An interpreter can explain it. Ask for an appointment.", "يشرحه لك مترجم إشارة. اطلب موعداً."],
  ], [["Work permit", "طلب إذن عمل"], ["Late pay complaint", "شكوى تأخر راتب"], ["Register as a job seeker", "التسجيل كباحث عن عمل"], ["Contract explained in sign", "شرح العقد بلغة الإشارة"]]),
  agency("insurance", ["Virtual Social Insurance", "جهة التأمينات الافتراضية"], "umbrella", [
    ["How many years have I worked?", "كم سنة خدمتي؟", "You can see this in your details at the Staff Bureau.", "تجدها في بياناتك لدى ديوان الموظفين للصم."],
    ["Can I buy extra years?", "هل يمكنني ضم مدة خدمة؟", "Yes, up to 3 virtual years.", "نعم، حتى ٣ سنوات افتراضية."],
    ["When is the pension paid?", "متى يُصرف المعاش؟", "On day 1 of each month.", "في أول يوم من كل شهر."],
    ["Can I take an advance?", "هل يمكنني استبدال جزء من المعاش؟", "Yes. Send the request to know the amount.", "نعم. قدّم الطلب لمعرفة المبلغ."],
  ], [["Service statement", "كشف مدة الخدمة"], ["Add service years", "ضم مدة خدمة"], ["Pension advance", "استبدال معاش"], ["Change bank details", "تغيير بيانات البنك"]]),
  agency("youth", ["Virtual Youth and Sport", "جهة الشباب والرياضة الافتراضية"], "ball", [
    ["Is there a sports club for Deaf people?", "هل يوجد نادٍ رياضي للصم؟", "Yes, a virtual club open every evening.", "نعم، نادٍ افتراضي مفتوح كل مساء."],
    ["How old must I be?", "ما العمر المطلوب؟", "From 8 years old.", "من ٨ سنوات."],
    ["How much is membership?", "كم رسوم الاشتراك؟", "It is free in this demo.", "الاشتراك مجاني في هذه التجربة."],
    ["Do the coaches sign?", "هل يعرف المدربون لغة الإشارة؟", "Yes, all the virtual coaches do.", "نعم، كل المدربين الافتراضيين."],
  ], [["Club membership", "طلب عضوية نادٍ"], ["Book a pitch", "حجز ملعب"], ["Join a tournament", "المشاركة في بطولة"], ["Start a youth team", "تأسيس فريق شبابي"]]),
  agency("environment", ["Virtual Environment Agency", "جهة البيئة الافتراضية"], "leaf", [
    ["How do I report pollution?", "كيف أبلغ عن تلوث؟", "Send a report with a photo and the place.", "قدّم بلاغاً مع صورة والمكان."],
    ["When is camping season?", "متى يبدأ موسم التخييم؟", "In the virtual month of November.", "في شهر نوفمبر الافتراضي."],
    ["Where can I recycle?", "أين يمكنني إعادة التدوير؟", "At the 6 virtual collection points.", "في نقاط التجميع الافتراضية الست."],
    ["Can I volunteer?", "هل يمكنني التطوع؟", "Yes. Send a volunteer request.", "نعم. قدّم طلب تطوع."],
  ], [["Report pollution", "بلاغ تلوث"], ["Camping permit", "تصريح تخييم"], ["Volunteer", "طلب تطوع"], ["Recycling bin", "طلب حاوية تدوير"]]),
];

export const findAgency = (id: string) => agencies.find((a) => a.id === id);
export const findItem = (agency: Agency | undefined, id: string) => agency?.items.find((i) => i.id === id);
