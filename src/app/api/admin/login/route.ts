import { cookies } from "next/headers";
import {
  createAdminSession,
  passwordsMatch,
  resolveAdminPassword,
  sameOriginWrite,
} from "@/lib/waitlist";

export const runtime = "nodejs";

export async function POST(request: Request) {
  if (!sameOriginWrite(request)) {
    return Response.json({ ok: false, error: "Request blocked." }, { status: 403 });
  }
  const password = await resolveAdminPassword();
  if (!password) {
    return Response.json({ ok: false, error: "Admin access is not configured." }, { status: 503 });
  }
  let body: { password?: string };
  try {
    body = (await request.json()) as { password?: string };
  } catch {
    return Response.json({ ok: false, error: "Enter the admin password." }, { status: 400 });
  }
  const given = typeof body.password === "string" ? body.password : "";
  if (!passwordsMatch(password, given)) {
    return Response.json({ ok: false, error: "That password is not correct." }, { status: 401 });
  }
  const token = await createAdminSession();
  const jar = await cookies();
  jar.set("truesheet_admin", token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 12,
  });
  return Response.json({ ok: true });
}
