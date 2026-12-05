import { cookies } from "next/headers";
import { env } from "./env";

export const SESSION_COOKIE = "admin_session";

export class AdminApiError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}

/** Panggil endpoint di admin-serbatech-be dengan token sesi dari cookie login. */
export async function adminApi<T>(
  path: string,
  init: { method?: string; body?: unknown } = {},
): Promise<T> {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  if (!token) throw new AdminApiError(401, "Belum login");

  const res = await fetch(`${env.ADMIN_API_URL}/v1${path}`, {
    method: init.method ?? "GET",
    headers: {
      "content-type": "application/json",
      "x-admin-session": token,
    },
    body: init.body ? JSON.stringify(init.body) : undefined,
    cache: "no-store",
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new AdminApiError(res.status, text || `Gagal memanggil ${path}`);
  }

  const text = await res.text();
  if (!text) return undefined as T;
  return JSON.parse(text) as T;
}

/** Login ke admin-serbatech-be, dipakai route handler /api/login. */
export async function loginToAdminBackend(
  email: string,
  password: string,
): Promise<{ token: string } | null> {
  const res = await fetch(`${env.ADMIN_API_URL}/v1/auth/login`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ email, password }),
    cache: "no-store",
  });
  if (!res.ok) return null;
  return (await res.json()) as { token: string };
}
