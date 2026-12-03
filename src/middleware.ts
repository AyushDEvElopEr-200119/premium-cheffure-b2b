import { NextResponse, type NextRequest } from "next/server";

/**
 * B2B site: every page needs a signed-in account. Signed-out visitors are sent to /login
 * (with ?next= so they come back to the page they asked for); signed-in visitors skip the
 * sign-in and sign-up pages.
 *
 * Only checks that the stand-in session cookie exists (see src/lib/session.ts). Once a real
 * auth provider is connected, verify its signed session here instead.
 */

const SESSION_COOKIE = "pt-session"; // keep in sync with src/lib/session.ts

/** Pages a signed-out visitor can open. */
const PUBLIC = ["/login", "/signup", "/verify-email", "/forgot-password", "/reset-password"];
/** Pages a signed-in visitor has no reason to see. */
const SIGNED_OUT_ONLY = ["/login", "/signup"];

const matches = (path: string, list: string[]) => list.some((p) => path === p || path.startsWith(`${p}/`));

export function middleware(req: NextRequest) {
  const { pathname, search } = req.nextUrl;
  const signedIn = !!req.cookies.get(SESSION_COOKIE)?.value;

  if (!signedIn && !matches(pathname, PUBLIC)) {
    const url = req.nextUrl.clone();
    url.pathname = "/login";
    url.search = pathname === "/" && !search ? "" : `?next=${encodeURIComponent(pathname + search)}`;
    return NextResponse.redirect(url);
  }

  if (signedIn && matches(pathname, SIGNED_OUT_ONLY)) {
    const url = req.nextUrl.clone();
    url.pathname = "/";
    url.search = "";
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  // Everything except Next.js internals and static files (images, fonts, favicon…).
  matcher: ["/((?!_next/|.*\\.[\\w]+$).*)"],
};
