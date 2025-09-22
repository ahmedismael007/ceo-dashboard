import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { i18n } from "../i18n-config";
import jwt from "jsonwebtoken";
import { getLocaleFromPath } from "./lib/utils/getLocaleFromPath";

function isAuthenticated(request: NextRequest): boolean {
  const token = request.cookies.get("auth_token")?.value;
  if (!token) return false;

  try {
    jwt.verify(token, process.env.JWT_SECRET!);
    return true;
  } catch {
    return false;
  }
}

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  const PUBLIC_FILE = /\.(.*)$/;
  const STATIC_PATHS = [
    "/manifest.json",
    "/favicon.ico",
    "/robots.txt",
    "/sitemap.xml",
  ];
  const STATIC_PREFIXES = [
    "/images/",
    "/fonts/",
    "/css/",
    "/js/",
    "/_next/",
    "/public/",
  ];

  if (
    STATIC_PATHS.includes(pathname) ||
    (PUBLIC_FILE.test(pathname) &&
      STATIC_PREFIXES.some((prefix) => pathname.startsWith(prefix)))
  ) {
    return NextResponse.next();
  }

  if (pathname.startsWith("/authentication")) {
    return NextResponse.next();
  }

  const locale = getLocaleFromPath(pathname);

  const pathnameIsMissingLocale = i18n.locales.every(
    (loc) => !pathname.startsWith(`/${loc}/`) && pathname !== `/${loc}`
  );

  if (pathnameIsMissingLocale) {
    if (!isAuthenticated(request)) {
      return NextResponse.redirect(
        new URL(`/${locale}/authentication`, request.url)
      );
    }
    return NextResponse.redirect(new URL(`/${locale}${pathname}`, request.url));
  }



}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
