import { NextResponse } from "next/server";
import { verifySolution } from "altcha-lib/v1";
import { SESSION_COOKIE, loginToAdminBackend } from "@/lib/admin-api";
import { ALTCHA_ENABLED, ALTCHA_SECRET } from "@/lib/altcha";

export async function POST(request: Request): Promise<Response> {
  const body = (await request.json().catch(() => null)) as {
    email?: string;
    password?: string;
    altcha?: string;
  } | null;
  const email = body?.email?.trim();
  const password = body?.password;
  if (!email || !password) {
    return NextResponse.json(
      { message: "Email dan password wajib diisi" },
      { status: 400 },
    );
  }

  if (
    ALTCHA_ENABLED &&
    (!body?.altcha || !(await verifySolution(body.altcha, ALTCHA_SECRET)))
  ) {
    return NextResponse.json(
      { message: "Verifikasi keamanan belum selesai, coba lagi" },
      { status: 400 },
    );
  }

  const result = await loginToAdminBackend(email, password);
  if (!result) {
    return NextResponse.json(
      { message: "Email atau password salah" },
      { status: 401 },
    );
  }

  const res = NextResponse.json({ ok: true });
  res.cookies.set(SESSION_COOKIE, result.token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
  return res;
}
