import Link from "next/link";
import { site } from "@/lib/site";

const nav = [
  { href: "/#fleet", label: "Fleet" },
  { href: "/#how", label: "How it works" },
  { href: "/#why", label: "Why us" },
  { href: "/#faq", label: "FAQ" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-ink/80 backdrop-blur">
      <div className="wrap flex h-16 items-center justify-between">
        <Link href="/" className="flex items-baseline gap-2">
          <span className="font-display text-lg tracking-tight text-bone">
            Miami Exotic
          </span>
          <span className="text-[10px] uppercase tracking-[0.3em] text-gold">
            Rentals
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {nav.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="text-sm text-bone/70 transition hover:text-gold"
            >
              {n.label}
            </a>
          ))}
        </nav>

        <a
          href={site.phoneHref}
          className="bg-gold px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-ink transition hover:bg-gold-soft"
        >
          {site.phone}
        </a>
      </div>
    </header>
  );
}
