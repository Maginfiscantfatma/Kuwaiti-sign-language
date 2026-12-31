/** Fades the other parts while one is pointed at or chosen. */
export const dim = (lit: string | null, key: string) => (lit !== null && lit !== key ? "part is-dim" : "part");
