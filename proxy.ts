import { NextResponse, type NextRequest } from "next/server";
import { isLocale, LOCALE_COOKIE } from "@/lib/i18n";
import { openAuth } from "@/lib/server/auth";

/** Sign in and sign up are the only screens that open for everyone. */
const OPEN_SCREENS = /^\/[^/]+(\/signup)?\/?$/;

/** Adds the language to the URL, renews the sign in, and closes every other screen to visitors. */
export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const lang = pathname.split("/")[1];
  if (!isLocale(lang)) return goTo(request, `/${languageOf(request)}${pathname === "/" ? "" : pathname}`);

  let response = NextResponse.next({ request });
  const auth = openAuth({
    getAll: () => request.cookies.getAll(),
    setAll: (list) => {
      list.forEach(({ name, value }) => request.cookies.set(name, value));
      response = NextResponse.next({ request });
      list.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
    },
  });
  const signedIn = Boolean((await auth?.getClaims())?.data);
  if (signedIn || OPEN_SCREENS.test(pathname)) return response;

  const closed = goTo(request, `/${lang}`);
  response.cookies.getAll().forEach((cookie) => closed.cookies.set(cookie));
  return closed;
}

/** The saved choice, then the browser's language. */
function languageOf(request: NextRequest) {
  const saved = request.cookies.get(LOCALE_COOKIE)?.value;
  if (saved && isLocale(saved)) return saved;
  return request.headers.get("accept-language")?.slice(0, 2).toLowerCase() === "ar" ? "ar" : "en";
}

function goTo(request: NextRequest, pathname: string) {
  const url = request.nextUrl.clone();
  url.pathname = pathname;
  return NextResponse.redirect(url);
}

export const config = { matcher: ["/((?!api/|_next|.*\\..*).*)"] };
