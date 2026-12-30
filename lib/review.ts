/** What the manager decides about a request or a project. */
export type Outcome = "accepted" | "rejected";

export const MAX_DETAILS = 600;

/** Who sent something, for the manager. Null when the number belongs to no account. */
export type Sender = { name: string; department: string; photo: string | null } | null;

/** Parts that requests and projects share. */
export type Sent = {
  id: number;
  /** Goes up with every change. Sent back with a change, so nobody changes something they have not seen. */
  version: number;
  sentAt: number;
  editedAt: number | null;
  /** From the manager. Null when accepted with the standard message. */
  message: string | null;
  /** Only the manager gets this. */
  from?: Sender;
};

/** The sender can edit or withdraw these. A finished or withdrawn one stays as it is. */
export const isOpen = (status: string) => status === "review" || status === "accepted" || status === "rejected";
