"use client";
import { useSaved } from "./api";
import type { Outcome, Sent } from "./review";

export type ProjectStatus = "review" | Outcome | "done" | "withdrawn";
export type Project = Sent & {
  status: ProjectStatus;
  name: string;
  goal: string;
  /** The virtual number of the person who sent it. */
  submittedBy: string;
  updates: { id: number; note: string }[];
};

/** The manager gets every project, everyone else gets their own. */
export const useProjects = (citizenId: string) => useSaved<Project[]>("projects", citizenId);
