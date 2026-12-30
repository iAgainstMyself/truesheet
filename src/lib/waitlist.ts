import { randomBytes, timingSafeEqual } from "node:crypto";
import { sql } from "./db";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type WaitlistRow = {
  id: string | number;
  email: string;
  name: string | null;
  created_at: string | Date;
};

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export function validateSignup(email: string, name?: string): string | null {
  const normalized = normalizeEmail(email);
  if (!normalized) return "Enter an email address.";
  if (normalized.length > 254) return "That email is too long.";
  if (!EMAIL_RE.test(normalized)) return "Enter a valid email address.";
  if (name && name.trim().length > 80) return "Name must be 80 characters or fewer.";
  return null;
}

export async function addSignup(email: string, name?: string): Promise<void> {
  const normalized = normalizeEmail(email);
  const cleanName = name?.trim() ? name.trim() : null;
  await sql(
    `insert into waitlist_signups (email, name)
     values ($1, $2)
     on conflict (email) do update set name = coalesce(excluded.name, waitlist_signups.name)`,
    [normalized, cleanName],
  );
}

export async function listSignups(): Promise<WaitlistRow[]> {
  return sql<WaitlistRow>(
    "select id, email, name, created_at from waitlist_signups order by created_at desc, id desc",
  );
}

export async function signupCount(): Promise<number> {
  const rows = await sql<{ count: string }>("select count(*)::text as count from waitlist_signups");
  return Number(rows[0]?.count ?? 0);
}

export async function resolveAdminPassword(): Promise<string | null> {
  const fromEnv = process.env.TRUESHEET_WAITLIST_ADMIN?.trim() ?? "";
  return fromEnv || null;
}

export function passwordsMatch(expected: string, given: string): boolean {
  const a = Buffer.from(expected);
  const b = Buffer.from(given);
  if (a.length !== b.length) {
    timingSafeEqual(a, a);
    return false;
  }
  return timingSafeEqual(a, b);
}

export async function createAdminSession(): Promise<string> {
  const token = randomBytes(32).toString("hex");
  await sql("insert into admin_sessions (token, expires_at) values ($1, now() + interval '12 hours')", [token]);
  return token;
}

export async function sessionIsValid(token: string | undefined): Promise<boolean> {
  if (!token) return false;
  const rows = await sql<{ token: string }>(
    "select token from admin_sessions where token = $1 and expires_at > now()",
    [token],
  );
  return rows.length > 0;
}

export function sameOriginWrite(request: Request): boolean {
  const site = request.headers.get("sec-fetch-site");
  if (site === "same-origin" || site === "none") return true;
  if (site) return false;
  const origin = request.headers.get("origin");
  return Boolean(origin);
}

export function csvEscape(value: string): string {
  if (/[",\n]/.test(value)) return `"${value.replace(/"/g, '""')}"`;
  return value;
}
