export const locales = ["en", "ar"] as const;
export type Locale = (typeof locales)[number];
export type Localized = Record<Locale, string>;

export const LOCALE_COOKIE = "lang";

export const isLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

export const dirOf = (lang: Locale) => (lang === "ar" ? "rtl" : "ltr");

/** Numbers use Arabic-Indic digits on Arabic screens. */
export const num = (value: number, lang: Locale) =>
  new Intl.NumberFormat(lang === "ar" ? "ar-u-nu-arab" : "en").format(value);

const en = {
  siteName: "Kuwaiti Staff Affairs Bureau for the Deaf",
  siteTitle: "Kuwaiti Staff Affairs Bureau for the Deaf (virtual)",
  siteDescription: "A virtual reference that answers Deaf citizens in writing and Kuwaiti sign language.",
  skip: "Skip to content",
  mainNav: "Main",
  nav: { home: "Home", learn: "Learn", dictionary: "Dictionary", quiz: "Quiz" },
  sampleNotice:
    "The signs on this site are made-up samples. They have not been checked by Kuwaiti signers, so please don’t use them in real conversations yet.",
  home: {
    title: "Learn Kuwaiti sign language, one sign at a time",
    intro: "Watch a sign, copy it, then see if you remember it. Pick a topic and start with six signs.",
    start: "Start learning",
    quiz: "Take a quiz",
    tryWord: "Choose a word to see it signed",
    topics: "Pick a topic",
    partsTitle: "Look for three things in every sign",
    parts: [
      { title: "Hand shape", text: "Which fingers are up, and which are folded." },
      { title: "Place", text: "Where the hand sits: forehead, chin, chest or shoulder." },
      { title: "Movement", text: "How the hand moves, or whether it stays still." },
    ],
  },
  learn: {
    title: "Learn",
    intro: "Each topic has six signs. Mark a sign as learned when you can do it without looking.",
    learned: (done: string, total: string) => `${done} of ${total} learned`,
    markLearned: "Mark as learned",
    unmark: "Learned. Undo?",
    learnedTag: "Learned",
    previous: "Previous",
    next: "Next",
    quizTopic: "Quiz this topic",
    position: (n: string, total: string) => `Sign ${n} of ${total}`,
    howTo: "How to make it",
    mirror: "You are facing the signer, so their right hand is on your left.",
  },
  parts: { shape: "Hand shape", place: "Place", motion: "Movement" },
  dictionary: {
    title: "Dictionary",
    intro: "Search every sign in English or Arabic.",
    label: "Search for a word",
    placeholder: "For example: coffee",
    filter: "Topic",
    all: "All topics",
    count: (n: number, shown: string) => `${shown} ${n === 1 ? "sign" : "signs"}`,
    empty: "No signs match that word. Try another spelling, or show all topics.",
    clear: "Clear search",
  },
  quiz: {
    title: "Quiz",
    intro: "Pick a topic, or mix them all together.",
    mixed: "All topics",
    questions: (n: string) => `${n} questions`,
    best: (n: string) => `Best score ${n}`,
    notTaken: "Not taken yet",
    ready: "Some questions show a sign and ask for the word. Others give a word and ask for the sign.",
    start: "Start quiz",
    question: (n: string, total: string) => `Question ${n} of ${total}`,
    whichWord: "What does this sign mean?",
    whichSign: (word: string) => `Which sign means “${word}”?`,
    correct: "Correct.",
    wrong: (word: string) => `Not quite. The answer is “${word}”.`,
    wrongSign: "Not quite. The right sign is outlined in green.",
    next: "Next question",
    finish: "See my score",
    score: (n: string, total: string) => `You got ${n} of ${total}`,
    perfect: "Every answer was right.",
    review: "Practise the ones you missed:",
    again: "Try again",
    other: "Choose another quiz",
    option: (n: string) => `Sign ${n}`,
  },
  notFound: {
    title: "We can’t find that page",
    text: "The link may be old or mistyped.",
    back: "Go to the home page",
  },
};

export type Messages = typeof en;

const ar: Messages = {
  siteName: "ديوان شؤون الموظفين الكويتيين لفئة الصم",
  siteTitle: "ديوان شؤون الموظفين الكويتيين لفئة الصم (افتراضي)",
  siteDescription: "مرجع افتراضي يجيب المواطنين الصم كتابةً وبلغة الإشارة الكويتية.",
  skip: "انتقل إلى المحتوى",
  mainNav: "القائمة الرئيسية",
  nav: { home: "الرئيسية", learn: "تعلّم", dictionary: "القاموس", quiz: "اختبار" },
  sampleNotice:
    "الإشارات في هذا الموقع أمثلة غير حقيقية، ولم يراجعها مستخدمو لغة الإشارة الكويتية، لذلك نرجو عدم استخدامها في محادثات فعلية حالياً.",
  home: {
    title: "تعلّم لغة الإشارة الكويتية، إشارة بعد إشارة",
    intro: "شاهد الإشارة وقلّدها، ثم اختبر ذاكرتك. اختر موضوعاً وابدأ بست إشارات.",
    start: "ابدأ التعلّم",
    quiz: "ابدأ اختباراً",
    tryWord: "اختر كلمة لتشاهد إشارتها",
    topics: "اختر موضوعاً",
    partsTitle: "انتبه إلى ثلاثة أشياء في كل إشارة",
    parts: [
      { title: "شكل اليد", text: "أي الأصابع مرفوعة وأيها مطوية." },
      { title: "المكان", text: "موضع اليد: الجبين أو الذقن أو الصدر أو الكتف." },
      { title: "الحركة", text: "كيف تتحرك اليد، أو هل تبقى ثابتة." },
    ],
  },
  learn: {
    title: "تعلّم",
    intro: "في كل موضوع ست إشارات. ضع علامة على الإشارة عندما تتقنها دون النظر إليها.",
    learned: (done, total) => `تعلّمت ${done} من ${total}`,
    markLearned: "تعلّمت هذه الإشارة",
    unmark: "تم تعلّمها. تراجع؟",
    learnedTag: "تم تعلّمها",
    previous: "السابق",
    next: "التالي",
    quizTopic: "اختبر نفسك في هذا الموضوع",
    position: (n, total) => `الإشارة ${n} من ${total}`,
    howTo: "طريقة أداء الإشارة",
    mirror: "أنت تقابل الشخص في الرسم، لذلك تظهر يده اليمنى على يسارك.",
  },
  parts: { shape: "شكل اليد", place: "المكان", motion: "الحركة" },
  dictionary: {
    title: "القاموس",
    intro: "ابحث في كل الإشارات بالعربية أو الإنجليزية.",
    label: "ابحث عن كلمة",
    placeholder: "مثال: قهوة",
    filter: "الموضوع",
    all: "كل المواضيع",
    count: (_n, shown) => `عدد الإشارات: ${shown}`,
    empty: "لا توجد إشارة لهذه الكلمة. جرّب كتابة أخرى أو اعرض كل المواضيع.",
    clear: "امسح البحث",
  },
  quiz: {
    title: "اختبار",
    intro: "اختر موضوعاً، أو اجمع كل المواضيع معاً.",
    mixed: "كل المواضيع",
    questions: (n) => `عدد الأسئلة: ${n}`,
    best: (n) => `أفضل نتيجة: ${n}`,
    notTaken: "لم تجرّبه بعد",
    ready: "بعض الأسئلة تعرض إشارة وتسأل عن معناها، وبعضها يعطيك كلمة ويسأل عن إشارتها.",
    start: "ابدأ الاختبار",
    question: (n, total) => `السؤال ${n} من ${total}`,
    whichWord: "ما معنى هذه الإشارة؟",
    whichSign: (word) => `أي إشارة تعني «${word}»؟`,
    correct: "إجابة صحيحة.",
    wrong: (word) => `إجابة غير صحيحة. الجواب هو «${word}».`,
    wrongSign: "إجابة غير صحيحة. الإشارة الصحيحة محددة باللون الأخضر.",
    next: "السؤال التالي",
    finish: "اعرض نتيجتي",
    score: (n, total) => `أجبت عن ${n} من ${total} بشكل صحيح`,
    perfect: "كل إجاباتك صحيحة.",
    review: "راجع الإشارات التي أخطأت فيها:",
    again: "أعد الاختبار",
    other: "اختر اختباراً آخر",
    option: (n) => `الإشارة ${n}`,
  },
  notFound: {
    title: "لم نجد هذه الصفحة",
    text: "قد يكون الرابط قديماً أو مكتوباً بشكل خاطئ.",
    back: "اذهب إلى الصفحة الرئيسية",
  },
};

const messages: Record<Locale, Messages> = { en, ar };

export const getMessages = (lang: Locale) => messages[lang];
