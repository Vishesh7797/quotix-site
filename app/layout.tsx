import type { Metadata, Viewport } from "next";
import Link from "next/link";
import "@fontsource/instrument-serif/400.css";
import "@fontsource-variable/inter";
import "./globals.css";
import ChatWidget from "@/components/ChatWidget";
import Header from "@/components/Header";
import { AI_PAGES, CASE, NAV, SITE } from "@/lib/site";

export const metadata: Metadata = { metadataBase: new URL(SITE.url), applicationName: "Quotix", robots: { index: true, follow: true, "max-image-preview": "large" } };
export const viewport: Viewport = { themeColor: "#f6f3ec" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth"><body>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      {children}
      <footer className="site"><div className="wrap foot">
        <div><Link className="logo" href="/">Quotix<i>.</i></Link><p>AI agents, bots and search for businesses worldwide</p><a href={`mailto:${SITE.email}`}>{SITE.email}</a></div>
        <div><h2>Services</h2>{NAV.slice(0, 5).map(n => <Link key={n.href} href={n.href}>{n.label}</Link>)}</div>
        <div><h2>AI agents</h2>{AI_PAGES.map(n => <Link key={n.slug} href={"/" + n.slug}>{n.name}</Link>)}</div>
        <div><h2>Company</h2><Link href="/about">About</Link><Link href={CASE.path}>Case study</Link><Link href="/contact">Contact</Link><Link href="/demo">Book a demo</Link><Link href="/privacy">Privacy</Link></div>
      </div></footer>
      <ChatWidget />
    </body></html>
  );
}
