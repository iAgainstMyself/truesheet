import { addSignup, sameOriginWrite, validateSignup } from "@/lib/waitlist";

export const runtime = "nodejs";

export async function POST(request: Request) {
  if (!sameOriginWrite(request)) {
    return Response.json({ ok: false, error: "Request blocked." }, { status: 403 });
  }
  let body: { email?: string; name?: string };
  try {
    body = (await request.json()) as { email?: string; name?: string };
  } catch {
    return Response.json({ ok: false, error: "Send a JSON email payload." }, { status: 400 });
  }
  const email = typeof body.email === "string" ? body.email : "";
  const name = typeof body.name === "string" ? body.name : "";
  const error = validateSignup(email, name);
  if (error) {
    return Response.json({ ok: false, error }, { status: 400 });
  }
  await addSignup(email, name);
  return Response.json({ ok: true });
}
