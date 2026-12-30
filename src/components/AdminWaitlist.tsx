"use client";

import { FormEvent, useEffect, useState } from "react";

type Row = { id: string | number; email: string; name: string | null; created_at: string };

export function AdminWaitlist() {
  const [password, setPassword] = useState("");
  const [authed, setAuthed] = useState(false);
  const [rows, setRows] = useState<Row[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  async function loadRows() {
    const response = await fetch("/api/admin/waitlist", { cache: "no-store" });
    if (response.status === 401) {
      setAuthed(false);
      setRows([]);
      return;
    }
    const data = (await response.json()) as { ok?: boolean; rows?: Row[]; error?: string };
    if (!response.ok || !data.ok) {
      throw new Error(data.error || "Could not load the waitlist.");
    }
    setAuthed(true);
    setRows(data.rows ?? []);
  }

  useEffect(() => {
    void loadRows()
      .catch((err: unknown) => setError(err instanceof Error ? err.message : "Could not load the waitlist."))
      .finally(() => setLoading(false));
  }, []);

  async function onLogin(event: FormEvent) {
    event.preventDefault();
    setError(null);
    const response = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ password }),
    });
    const data = (await response.json()) as { ok?: boolean; error?: string };
    if (!response.ok || !data.ok) {
      setError(data.error || "Could not sign in.");
      return;
    }
    setPassword("");
    await loadRows();
  }

  if (loading) {
    return <p className="text-[var(--ink-soft)]">Checking admin session…</p>;
  }

  if (!authed) {
    return (
      <form onSubmit={(event) => void onLogin(event)} className="max-w-md rounded-2xl border border-[var(--rule-soft)] bg-[var(--card)] p-5">
        <h1 className="serif text-3xl">Waitlist admin</h1>
        <p className="mt-2 text-sm text-[var(--ink-soft)]">
          Enter the waitlist admin password to view and export saved emails.
        </p>
        <label className="mt-4 flex flex-col gap-1 text-sm">
          Password
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="rounded-lg border border-[var(--rule-soft)] bg-[var(--sheet)] px-3 py-2"
            autoComplete="current-password"
          />
        </label>
        <button type="submit" className="btn-ink mt-4 rounded-full px-4 py-2 text-sm">
          Open waitlist
        </button>
        {error ? <p className="mt-3 text-sm text-[var(--rule)]">{error}</p> : null}
      </form>
    );
  }

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="serif text-3xl">Waitlist</h1>
          <p className="mt-1 text-sm text-[var(--ink-soft)]">{rows.length} saved signup{rows.length === 1 ? "" : "s"}</p>
        </div>
        <a
          href="/api/admin/waitlist?format=csv"
          className="btn-ink rounded-full px-4 py-2 text-sm no-underline"
        >
          Export CSV
        </a>
      </div>
      <div className="mt-6 overflow-x-auto rounded-2xl border border-[var(--rule-soft)] bg-[var(--card)]">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-[var(--rule-soft)] text-[var(--ink-soft)]">
              <th className="px-4 py-3 font-medium">Email</th>
              <th className="px-4 py-3 font-medium">Name</th>
              <th className="px-4 py-3 font-medium">Saved</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={String(row.id)} className="border-b border-[var(--rule-soft)]">
                <td className="px-4 py-3">{row.email}</td>
                <td className="px-4 py-3">{row.name || "—"}</td>
                <td className="px-4 py-3">{new Date(row.created_at).toLocaleString()}</td>
              </tr>
            ))}
            {rows.length === 0 ? (
              <tr>
                <td className="px-4 py-6 text-[var(--ink-soft)]" colSpan={3}>
                  No signups yet.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </div>
  );
}
