"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV } from "@/lib/site";

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  return (
    <header className="top">
      <div className="wrap bar">
        <Link className="logo" href="/" aria-label="Quotix home">Quotix<i>.</i></Link>
        <button className="menu" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
        <nav id="nav" className={open ? "nav open" : "nav"} aria-label="Main">
          {NAV.map(n => <Link key={n.href} href={n.href} aria-current={path === n.href ? "page" : undefined}>{n.label}</Link>)}
          <Link className="btn" href="/demo">Book a demo</Link>
        </nav>
      </div>
    </header>
  );
}
