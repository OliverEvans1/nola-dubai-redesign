"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const nav = [
  ["/city-walk", "City Walk"],
  ["/jlt", "JLT"],
  ["/menus", "Menus"],
  ["/whats-on", "What’s on"],
  ["/awards", "Awards"],
  ["/contact", "Contact"],
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <Link className="wordmark" href="/" aria-label="NOLA Dubai home" onClick={() => setOpen(false)}>
        <span>NOLA</span><small>Dubai</small>
      </Link>
      <button className="menu-toggle" aria-expanded={open} aria-label="Toggle navigation" onClick={() => setOpen((v) => !v)}>
        <span /> <span />
      </button>
      <nav className={open ? "nav-links is-open" : "nav-links"} aria-label="Main navigation">
        {nav.map(([href, label]) => (
          <Link key={href} href={href} className={pathname === href ? "active" : ""} onClick={() => setOpen(false)}>{label}</Link>
        ))}
        <Link href="/reservations" className="nav-book" onClick={() => setOpen(false)}>Reserve</Link>
      </nav>
    </header>
  );
}
