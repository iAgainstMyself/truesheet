import { cookies } from "next/headers";
import { csvEscape, listSignups, sessionIsValid } from "@/lib/waitlist";

export const runtime = "nodejs";

async function requireAdmin(): Promise<Response | null> {
  const jar = await cookies();
  const token = jar.get("truesheet_admin")?.value;
  if (!(await sessionIsValid(token))) {
    return Response.json({ ok: false, error: "Admin sign-in required." }, { status: 401 });
  }
  return null;
}

export async function GET(request: Request) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const rows = await listSignups();
  const url = new URL(request.url);
  if (url.searchParams.get("format") === "csv") {
    const lines = ["email,name,created_at", ...rows.map((row) => {
      const created = row.created_at instanceof Date ? row.created_at.toISOString() : String(row.created_at);
      return [csvEscape(row.email), csvEscape(row.name ?? ""), csvEscape(created)].join(",");
    })];
    return new Response(lines.join("\n"), {
      headers: {
        "content-type": "text/csv; charset=utf-8",
        "content-disposition": "attachment; filename=truesheet-waitlist.csv",
        "cache-control": "private, no-store",
      },
    });
  }
  return Response.json(
    { ok: true, count: rows.length, rows },
    { headers: { "cache-control": "private, no-store" } },
  );
}
