import { createServerClient, type CookieMethodsServer } from "@supabase/ssr";

/**
 * The sign in service. Its cookies cannot be read by scripts in the browser.
 * Use it for signing in and out only. Saved data goes through db().
 */
export function openAuth(cookies: CookieMethodsServer) {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) return null;
  return createServerClient(url, key, {
    cookies,
    cookieOptions: { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/" },
  }).auth;
}
