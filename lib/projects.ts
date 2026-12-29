"use client";
import { createStore, isRecord } from "./browserStore";
import type { Localized } from "./i18n";
import { typed, type Decision } from "./review";

export type ProjectStatus = "review" | "accepted" | "rejected" | "done";
export type Project = {
  id: string;
  status: ProjectStatus;
  name: Localized;
  goal: Localized;
  /** The virtual number of the person who sent it. */
  submittedBy: string;
  reviewedBy?: string;
  /** From the boss: a note on acceptance, or the reason for rejection. */
  message?: Localized;
  updates: Localized[];
};

/** Made-up sample projects. */
const SAMPLES: Project[] = [
  { id: "p1", status: "review", submittedBy: "204", name: { en: "Signed news corner", ar: "ركن الأخبار بلغة الإشارة" }, goal: { en: "A daily news summary in sign.", ar: "ملخص يومي للأخبار بلغة الإشارة." }, updates: [] },
  { id: "p2", status: "review", submittedBy: "318", name: { en: "Light alarms in schools", ar: "تنبيه ضوئي في المدارس" }, goal: { en: "Flashing lights beside every bell.", ar: "أضواء وامضة بجانب كل جرس." }, updates: [] },
  { id: "p3", status: "accepted", submittedBy: "204", reviewedBy: "900", name: { en: "Interpreter by video", ar: "مترجم إشارة عن بُعد" }, goal: { en: "Video interpreters at service desks.", ar: "مترجمون بالفيديو في صالات المراجعين." }, updates: [{ en: "The first 5 desks were chosen.", ar: "تم اختيار أول ٥ مكاتب." }] },
  { id: "p4", status: "accepted", submittedBy: "123", reviewedBy: "900", name: { en: "Computer course for Deaf staff", ar: "دورة حاسوب للموظفين الصم" }, goal: { en: "Train 40 virtual staff.", ar: "تدريب ٤٠ موظفاً افتراضياً." }, updates: [] },
  { id: "p5", status: "rejected", submittedBy: "318", reviewedBy: "900", name: { en: "Mobile service bus", ar: "حافلة خدمات متنقلة" }, goal: { en: "Bring services to homes.", ar: "توصيل الخدمات إلى المنازل." }, message: { en: "The budget plan is missing.", ar: "خطة الميزانية غير مرفقة." }, updates: [] },
  { id: "p6", status: "rejected", submittedBy: "456", reviewedBy: "900", name: { en: "Second sign library", ar: "مكتبة إشارة ثانية" }, goal: { en: "Open another library.", ar: "افتتاح مكتبة أخرى." }, message: { en: "It repeats a project that already exists.", ar: "يكرر مشروعاً موجوداً." }, updates: [] },
  { id: "p7", status: "done", submittedBy: "123", reviewedBy: "900", name: { en: "Written answers at every desk", ar: "إجابات مكتوبة في كل مكتب" }, goal: { en: "Screens that show written replies.", ar: "شاشات تعرض الردود المكتوبة." }, updates: [{ en: "All 12 screens are working.", ar: "كل الشاشات الـ١٢ تعمل." }] },
  { id: "p8", status: "done", submittedBy: "456", reviewedBy: "900", name: { en: "Deaf staff meeting day", ar: "يوم لقاء الموظفين الصم" }, goal: { en: "A yearly meeting.", ar: "لقاء سنوي." }, updates: [] },
];

/** Older visits did not save who sent a project, and only managers could send one. */
const upgrade = (raw: unknown): unknown =>
  !Array.isArray(raw)
    ? raw
    : raw.map((p) => {
        if (!isRecord(p) || typeof p.submittedBy === "string") return p;
        const { reason, ...rest } = p;
        const sample = SAMPLES.find((s) => s.id === p.id);
        return {
          ...rest,
          submittedBy: sample?.submittedBy ?? "900",
          ...(p.status !== "review" && { reviewedBy: "900" }),
          ...(isRecord(reason) && { message: reason }),
        };
      });

const store = createStore<Project[]>(
  "local",
  "portal-projects",
  SAMPLES,
  (v): v is Project[] =>
    Array.isArray(v) && v.every((p) => isRecord(p) && isRecord(p.name) && isRecord(p.goal) && Array.isArray(p.updates)),
  upgrade,
);

/** Every project. Only the boss's screens may show them all. */
export const useProjects = () => store.use() ?? [];
export const useProjectsOf = (citizenId: string) => useProjects().filter((p) => p.submittedBy === citizenId);

export const addProject = (submittedBy: string, name: string, goal: string) =>
  store.set([
    { id: `n${Date.now()}`, status: "review", submittedBy, name: typed(name), goal: typed(goal), updates: [] },
    ...store.get(),
  ]);

const change = (id: string, from: ProjectStatus, next: (project: Project) => Project) =>
  store.set(store.get().map((p) => (p.id === id && p.status === from ? next(p) : p)));

/** Only the person who sent an accepted project adds updates to it. */
export const addUpdate = (id: string, citizenId: string, note: string) =>
  change(id, "accepted", (p) => (p.submittedBy === citizenId ? { ...p, updates: [...p.updates, typed(note)] } : p));

export const decideProject = (id: string, decision: Decision) => change(id, "review", (p) => ({ ...p, ...decision }));
export const finishProject = (id: string) => change(id, "accepted", (p) => ({ ...p, status: "done" }));
