import { NextResponse, type NextRequest } from "next/server";
import { isLocale, LOCALE_COOKIE } from "@/lib/i18n";

/** Sends URLs without a language to the saved choice, then the browser's language. */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (isLocale(pathname.split("/")[1])) return;

  const saved = request.cookies.get(LOCALE_COOKIE)?.value;
  const browser = request.headers.get("accept-language")?.slice(0, 2).toLowerCase();
  const lang = saved && isLocale(saved) ? saved : browser === "ar" ? "ar" : "en";

  const url = request.nextUrl.clone();
  url.pathname = `/${lang}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = { matcher: ["/((?!api/|_next|.*\\..*).*)"] };
