import type { Locale } from "./i18n";

/** Text for the first page after signing in, for the replies and for the bell. */
const en = {
  title: "Home",
  welcome: "Welcome to your page",
  allRequests: "All my requests",
  replies: "Replies to you",
  noReplies: "No replies yet. When the manager answers, you will see it here.",
  isNew: "New",
  markRead: "Mark all as read",
  project: "Project",
  bell: (n: string) => `Notifications. New: ${n}`,
  noBell: "Notifications. Nothing new",
};

const ar: typeof en = {
  title: "الرئيسية",
  welcome: "أهلاً بك في صفحتك",
  allRequests: "كل طلباتي",
  replies: "إشعارات الرد",
  noReplies: "لا توجد ردود بعد. عندما يرد المدير، سترى رده هنا.",
  isNew: "جديد",
  markRead: "حدّد الكل كمقروء",
  project: "مشروع",
  bell: (n) => `الإشعارات. الجديد: ${n}`,
  noBell: "الإشعارات. لا يوجد جديد",
};

export const getHomeText = (lang: Locale) => (lang === "ar" ? ar : en);
