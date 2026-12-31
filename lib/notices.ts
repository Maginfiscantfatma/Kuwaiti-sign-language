"use client";
import { useSaved, type Saved } from "./api";
import { createStore, isRecord } from "./browserStore";
import { useProjects, type Project, type ProjectStatus } from "./projects";
import type { SentRequest } from "./requests";
import type { Citizen } from "./session";

/** Something to read: a reply for the sender, or something waiting for the manager. */
export type Notice = { key: string; isNew: boolean; status: ProjectStatus } & (
  | { kind: "request"; sent: SentRequest }
  | { kind: "project"; sent: Project }
);

/** The replies each person has read, kept in this browser. A new answer has a new version, so it counts as new again. */
const read = createStore<Record<string, string[]>>("local", "read-replies", {}, (v): v is Record<string, string[]> =>
  isRecord(v) && Object.values(v).every((list) => Array.isArray(list) && list.every((key) => typeof key === "string")),
);
export const markRead = (citizenId: string, notices: Notice[]) =>
  read.set({ ...read.get(), [citizenId]: notices.map((n) => n.key) });

const isReply = (status: string) => status === "accepted" || status === "rejected" || status === "done";

/** New ones first, then by date. */
export function useNotices({ id, boss }: Citizen): Saved<Notice[]> {
  const requests = useSaved<SentRequest[]>(boss ? "requests?view=all" : "requests", id);
  const projects = useProjects(id);
  const seen = read.use();

  const reload = () => Promise.all([requests.mutate(), projects.mutate()]);
  if (!requests.data || !projects.data || !seen) return { error: requests.error ?? projects.error, mutate: reload };

  const all = [
    ...requests.data.map((sent) => ({ kind: "request" as const, sent })),
    ...projects.data.map((sent) => ({ kind: "project" as const, sent })),
  ];
  const data = all
    .filter(({ sent }) => (boss ? sent.status === "review" : isReply(sent.status)))
    .map((n): Notice => {
      const key = `${n.kind}:${n.sent.id}:${n.sent.version}`;
      return { ...n, key, status: n.sent.status, isNew: boss || !seen[id]?.includes(key) };
    })
    .sort((a, b) => Number(b.isNew) - Number(a.isNew) || b.sent.sentAt - a.sent.sentAt);
  return { data, mutate: reload };
}
