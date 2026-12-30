"use client";

import { FormEvent, useState } from "react";

export function WaitlistForm({ compact = false }: { compact?: boolean }) {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [status, setStatus] = useState<"idle" | "saving" | "done" | "error">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setStatus("saving");
    setMessage("");
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus("error");
      setMessage("Enter a valid email address.");
      return;
    }
    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email, name }),
      });
      const data = (await response.json()) as { ok?: boolean; error?: string };
      if (!response.ok || !data.ok) {
        throw new Error(data.error || "Could not save that email.");
      }
      setStatus("done");
      setMessage("You are on the TrueSheet Pro early-access list. We will write when CSV batch merge opens.");
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Could not save that email.");
    }
  }

  if (status === "done") {
    return (
      <div className="rounded-2xl border border-[var(--sage)] bg-[rgba(61,92,74,0.08)] p-4 text-sm text-[var(--sage-deep)]">
        {message}
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className={`grid gap-3 ${compact ? "" : "sm:grid-cols-[1fr_1fr_auto]"}`}>
      {!compact ? (
        <label className="flex flex-col gap-1 text-sm">
          <span>Name (optional)</span>
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            maxLength={80}
            className="rounded-lg border border-[var(--rule-soft)] bg-[var(--sheet)] px-3 py-2"
            autoComplete="name"
          />
        </label>
      ) : null}
      <label className="flex flex-col gap-1 text-sm">
        <span>Email</span>
        <input
          type="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          maxLength={254}
          className="rounded-lg border border-[var(--rule-soft)] bg-[var(--sheet)] px-3 py-2"
          autoComplete="email"
        />
      </label>
      <button
        type="submit"
        disabled={status === "saving"}
        className="self-end rounded-full bg-[var(--rule)] px-4 py-2 text-sm text-white disabled:opacity-60"
      >
        {status === "saving" ? "Saving…" : "Join waitlist"}
      </button>
      {message ? <p className="text-sm text-[var(--rule)] sm:col-span-3">{message}</p> : null}
    </form>
  );
}
