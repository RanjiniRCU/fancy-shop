import "server-only";

import { createHmac } from "crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export const ADMIN_COOKIE = "gv_admin_sess";

function secret(): string {
  return process.env.ADMIN_SESSION_SECRET || process.env.ADMIN_PASSWORD || "change-me-in-production";
}

/** 12-hour signed session token (payload.sig). */
export function createAdminToken(): string {
  const exp = Math.floor(Date.now() / 1000) + 12 * 3600;
  const payload = Buffer.from(JSON.stringify({ exp }), "utf8").toString("base64url");
  const sig = createHmac("sha256", secret()).update(payload).digest("base64url");
  return `${payload}.${sig}`;
}

export function verifyAdminToken(token: string | undefined | null): boolean {
  if (!token || !token.includes(".")) return false;
  const i = token.lastIndexOf(".");
  const payload = token.slice(0, i);
  const sig = token.slice(i + 1);
  try {
    const expected = createHmac("sha256", secret()).update(payload).digest("base64url");
    if (sig.length !== expected.length || !timingSafeEqualStr(sig, expected)) return false;
    const { exp } = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as { exp: number };
    return typeof exp === "number" && Math.floor(Date.now() / 1000) < exp;
  } catch {
    return false;
  }
}

function timingSafeEqualStr(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let out = 0;
  for (let i = 0; i < a.length; i++) out |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return out === 0;
}

export function getAdminTokenFromCookies(): string | undefined {
  return cookies().get(ADMIN_COOKIE)?.value;
}

export function assertAdminOrRedirect(): void {
  if (!verifyAdminToken(getAdminTokenFromCookies())) {
    redirect("/admin/login");
  }
}
