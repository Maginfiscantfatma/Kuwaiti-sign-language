"use client";
import { useSaved } from "./api";

export type ProjectStatus = "review" | "accepted" | "rejected" | "done";
export type Project = {
  id: number;
  status: ProjectStatus;
  name: string;
  goal: string;
  /** The virtual number of the person who sent it. */
  submittedBy: string;
  /** From the boss: a note on acceptance, or the reason for rejection. Null for the standard message. */
  message: string | null;
  updates: { id: number; note: string }[];
};

/** The boss gets every project, everyone else gets their own. */
export const useProjects = (citizenId: string) => useSaved<Project[]>("projects", citizenId);
