import { NextRequest, NextResponse } from "next/server";
import { SESSION_COOKIE } from "./lib/admin-api";

const PUBLIC_FILE = /\.(.*)$/;

export function proxy(request: NextRequest): NextResponse {
  const { pathname } = request.nextUrl;

  // Aset publik (logo, dll di /public) dan favicon/apple-icon yang
  // di-generate Next.js tidak perlu login — kalau ikut digate, gambar jadi
  // 307 ke /login dan rusak di halaman login itu sendiri.
  if (
    PUBLIC_FILE.test(pathname) ||
    pathname === "/icon" ||
    pathname === "/apple-icon"
  ) {
    return NextResponse.next();
  }

  const hasKey = request.cookies.has(SESSION_COOKIE);
  const isLoginRoute = pathname.startsWith("/login");

  if (!hasKey && !isLoginRoute) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    return NextResponse.redirect(url);
  }

  if (hasKey && isLoginRoute) {
    const url = request.nextUrl.clone();
    url.pathname = "/";
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
