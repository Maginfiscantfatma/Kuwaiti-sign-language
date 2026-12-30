/** The signed-in person, as the screens know them. */
export type Citizen = {
  /** The virtual number that links them to their requests, projects and results. */
  id: string;
  name: string;
  department: string;
  boss: boolean;
  /** The current photo, or null. */
  photo: string | null;
};
