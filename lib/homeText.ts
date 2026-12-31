import type { Locale } from "./i18n";

/** Text for the first page after signing in, and for the bell. */
const en = {
  title: "Home",
  welcome: "Welcome to your page",
  agencies: "Agencies",
  allAgencies: "All agencies",
  reference: "Deaf Reference",
  allReference: "Everything in the reference",
  tools: { levels: "Sign levels", times: "Times in sign language", speller: "Spell a word", test: "Test yourself" },
  requests: "My requests",
  allRequests: "All my requests",
  noRequests: "You have not sent any requests yet.",
  replies: "Replies to you",
  noReplies: "No replies yet. When the manager answers, you will see it here.",
  waiting: "Waiting for your reply",
  openReview: "Open the manager’s page",
  noWaiting: "Nothing is waiting for your reply.",
  isNew: "New",
  markRead: "Mark all as read",
  project: "Project",
  from: "From:",
  bell: (n: string) => `Notifications. New: ${n}`,
  noBell: "Notifications. Nothing new",
};

const ar: typeof en = {
  title: "الرئيسية",
  welcome: "أهلاً بك في صفحتك",
  agencies: "الجهات",
  allAgencies: "كل الجهات",
  reference: "مرجع الصم",
  allReference: "كل محتوى المرجع",
  tools: { levels: "مستويات الإشارة", times: "الأوقات بلغة الإشارة", speller: "تهجئة كلمة", test: "اختبر نفسك" },
  requests: "طلباتي",
  allRequests: "كل طلباتي",
  noRequests: "لم ترسل أي طلب بعد.",
  replies: "إشعارات الرد",
  noReplies: "لا توجد ردود بعد. عندما يرد المدير، سترى رده هنا.",
  waiting: "بانتظار ردك",
  openReview: "افتح صفحة المدير",
  noWaiting: "لا يوجد شيء بانتظار ردك.",
  isNew: "جديد",
  markRead: "حدّد الكل كمقروء",
  project: "مشروع",
  from: "من:",
  bell: (n) => `الإشعارات. الجديد: ${n}`,
  noBell: "الإشعارات. لا يوجد جديد",
};

export const getHomeText = (lang: Locale) => (lang === "ar" ? ar : en);
