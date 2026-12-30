import Link from "next/link";

const links = [
  { href: "/templates", label: "Templates" },
  { href: "/design", label: "Designer" },
  { href: "/calibrate", label: "Calibrate" },
  { href: "/pro", label: "Pro waitlist" },
];

export function SiteHeader() {
  return (
    <header className="border-b border-[var(--rule-soft)] bg-[rgba(255,250,243,0.88)] backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-baseline gap-2 no-underline">
          <span className="serif text-xl tracking-tight">TrueSheet</span>
          <span className="hidden text-xs uppercase tracking-[0.18em] text-[var(--ink-soft)] sm:inline">
            millimetre-true labels
          </span>
        </Link>
        <nav className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="text-[var(--ink-soft)] no-underline hover:text-[var(--ink)]">
              {link.label}
            </Link>
          ))}
          <Link
            href="/design"
            className="btn-ink rounded-full px-3 py-1.5 no-underline"
          >
            Open designer
          </Link>
        </nav>
      </div>
    </header>
  );
}
