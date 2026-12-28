"use client";
import { createStore, isRecord } from "./browserStore";

/** The virtual citizen who is signed in. Demo only: this is not real security. */
export type Citizen = { name: string; id: string };
type Session = Citizen | false;

const store = createStore<Session>("session", "portal-citizen", false, (v): v is Session =>
  isRecord(v) && typeof v.name === "string" && typeof v.id === "string" && /^\d{3}$/.test(v.id),
);

/** null while loading, false when signed out. */
export const useCitizen = store.use;
export const signIn = (citizen: Citizen) => store.set(citizen);
export const signOut = () => store.set(false);

/** Turns Arabic-Indic digits into 0-9. */
export const plainDigits = (text: string) =>
  text.replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660));

/** Virtual numbers from 900 to 999 belong to the projects manager. */
export const isManager = (citizen: Citizen) => citizen.id.startsWith("9");
