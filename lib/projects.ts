"use client";
import { createStore, isRecord } from "./browserStore";
import type { Localized } from "./i18n";

export type ProjectStatus = "review" | "accepted" | "rejected" | "done";
export type Project = {
  id: string;
  status: ProjectStatus;
  name: Localized;
  goal: Localized;
  reason?: Localized;
  updates: Localized[];
};

const both = (text: string): Localized => ({ en: text, ar: text });

/** Made-up sample projects. */
const SAMPLES: Project[] = [
  { id: "p1", status: "review", name: { en: "Signed news corner", ar: "ركن الأخبار بلغة الإشارة" }, goal: { en: "A daily news summary in sign.", ar: "ملخص يومي للأخبار بلغة الإشارة." }, updates: [] },
  { id: "p2", status: "review", name: { en: "Light alarms in schools", ar: "تنبيه ضوئي في المدارس" }, goal: { en: "Flashing lights beside every bell.", ar: "أضواء وامضة بجانب كل جرس." }, updates: [] },
  { id: "p3", status: "accepted", name: { en: "Interpreter by video", ar: "مترجم إشارة عن بُعد" }, goal: { en: "Video interpreters at service desks.", ar: "مترجمون بالفيديو في صالات المراجعين." }, updates: [{ en: "The first 5 desks were chosen.", ar: "تم اختيار أول ٥ مكاتب." }] },
  { id: "p4", status: "accepted", name: { en: "Computer course for Deaf staff", ar: "دورة حاسوب للموظفين الصم" }, goal: { en: "Train 40 virtual staff.", ar: "تدريب ٤٠ موظفاً افتراضياً." }, updates: [] },
  { id: "p5", status: "rejected", name: { en: "Mobile service bus", ar: "حافلة خدمات متنقلة" }, goal: { en: "Bring services to homes.", ar: "توصيل الخدمات إلى المنازل." }, reason: { en: "The budget plan is missing.", ar: "خطة الميزانية غير مرفقة." }, updates: [] },
  { id: "p6", status: "rejected", name: { en: "Second sign library", ar: "مكتبة إشارة ثانية" }, goal: { en: "Open another library.", ar: "افتتاح مكتبة أخرى." }, reason: { en: "It repeats a project that already exists.", ar: "يكرر مشروعاً موجوداً." }, updates: [] },
  { id: "p7", status: "done", name: { en: "Written answers at every desk", ar: "إجابات مكتوبة في كل مكتب" }, goal: { en: "Screens that show written replies.", ar: "شاشات تعرض الردود المكتوبة." }, updates: [{ en: "All 12 screens are working.", ar: "كل الشاشات الـ١٢ تعمل." }] },
  { id: "p8", status: "done", name: { en: "Deaf staff meeting day", ar: "يوم لقاء الموظفين الصم" }, goal: { en: "A yearly meeting.", ar: "لقاء سنوي." }, updates: [] },
];

const store = createStore<Project[]>("local", "portal-projects", SAMPLES, (v): v is Project[] =>
  Array.isArray(v) && v.every((p) => isRecord(p) && isRecord(p.name) && isRecord(p.goal) && Array.isArray(p.updates)),
);

export const useProjects = () => store.use() ?? [];

export const addProject = (name: string, goal: string) =>
  store.set([
    { id: `n${Date.now()}`, status: "review", name: both(name), goal: both(goal), updates: [] },
    ...store.get(),
  ]);

/** Text that was not changed keeps both of its languages. */
export const editProject = (id: string, change: { name?: string; goal?: string; update?: string }) =>
  store.set(
    store.get().map((p) =>
      p.id !== id
        ? p
        : {
            ...p,
            name: change.name ? both(change.name) : p.name,
            goal: change.goal ? both(change.goal) : p.goal,
            updates: change.update ? [...p.updates, both(change.update)] : p.updates,
          },
    ),
  );
