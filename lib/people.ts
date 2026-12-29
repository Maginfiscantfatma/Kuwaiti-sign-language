/** Virtual numbers from 900 to 999 belong to the projects manager. */
export const isManager = ({ id }: { id: string }) => id.startsWith("9");
