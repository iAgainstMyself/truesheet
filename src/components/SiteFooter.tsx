import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-[var(--rule-soft)] bg-[rgba(255,250,243,0.7)]">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-8 text-sm text-[var(--ink-soft)] sm:px-6">
        <p>
          TrueSheet prints compatible layouts for Avery® US Letter and A4 sheet codes. TrueSheet is not affiliated with
          Avery Products Corporation. Avery is a trademark of its owner.
        </p>
        <p>Artwork and label text stay in your browser. Waitlist emails are stored only to notify you about Pro.</p>
        <p className="flex flex-wrap gap-4">
          <Link href="/templates">All templates</Link>
          <Link href="/calibrate">Printer calibration</Link>
          <Link href="/pro">TrueSheet Pro</Link>
        </p>
      </div>
    </footer>
  );
}
