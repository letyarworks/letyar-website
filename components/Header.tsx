import Link from "next/link";
import RidgeMark from "./RidgeMark";

const links = [
  { href: "/templates", label: "Templates" },
  { href: "/family", label: "Family" },
  { href: "/countdown", label: "Countdown" },
  { href: "/blog", label: "Blog" },
  { href: "/booking", label: "Booking" },
  { href: "/work", label: "Work" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/5 bg-ink/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-4">
        <Link href="/" className="flex shrink-0 items-center gap-2.5">
          <RidgeMark size={28} />
          <span className="font-display text-lg font-semibold tracking-tight text-paper">Letyar</span>
        </Link>
        <nav className="hidden items-center gap-5 overflow-x-auto font-body text-xs text-mist xl:flex" aria-label="Main navigation">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="whitespace-nowrap transition hover:text-paper">
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-3">
          <Link href="/login" className="hidden font-mono text-xs text-mist transition hover:text-paper sm:block">Log in</Link>
          <Link href="/signup" className="rounded-sm bg-cyan px-4 py-2 font-mono text-xs font-medium text-ink transition hover:bg-paper">Sign up</Link>
        </div>
      </div>
      <nav className="flex gap-5 overflow-x-auto border-t border-white/5 px-6 py-2 font-mono text-[10px] text-mist xl:hidden" aria-label="Mobile navigation">
        {links.map((l) => <Link key={l.href} href={l.href} className="whitespace-nowrap">{l.label}</Link>)}
      </nav>
    </header>
  );
}
