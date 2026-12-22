import Link from "next/link";
import { CaseBand, FormSection, JsonLd } from "@/components/Bits";
import { NightDemo } from "@/components/Demos";
import { OfferList } from "@/components/OfferPage";
import { AI_PAGES, meta, orgLd, SITE } from "@/lib/site";

export const metadata = meta("/", "Quotix | AI Agents, Bots and SEO That Run the Work for You", "Quotix builds AI agents and bots that answer customers, chase leads and handle paperwork, and gets businesses found on Google and ChatGPT. Working worldwide.");

export default function Home() {
  return (
    <main id="main">
      <JsonLd graph={[orgLd, { "@type": "WebSite", name: "Quotix", alternateName: "Quotix AI", url: SITE.url }]} />
      <section className="hero"><div className="wrap split">
        <div><h1>Bots and agents that run the work for you</h1>
          <p className="lead">They answer your customers, chase your leads, process the paperwork and tell you what needs a decision. We build them around your business and keep them running, wherever you are in the world.</p>
          <div className="ctas"><a className="btn" href="#demo">Book a demo</a><a className="btn line" href="#services">See what we build</a></div></div>
        <NightDemo />
      </div></section>
      <section className="sec" id="services"><div className="wrap"><div className="head"><h2>What we build</h2></div><OfferList /></div></section>
      <CaseBand />
      <section className="sec" style={{ borderTop: 0 }}><div className="wrap"><div className="head"><h2>Which job would you hand over first?</h2></div>
        <div className="offers">{AI_PAGES.map(a => <Link key={a.slug} href={"/" + a.slug}><b>{a.name}</b><span>{a.line}</span><em>See how</em></Link>)}</div></div></section>
      <section className="sec"><div className="wrap two"><div><h2>How we work</h2></div>
        <ul className="rows">
          <li><h3>You talk to the builder</h3><p>The person on your first call is the one who builds it.</p></li>
          <li><h3>A fixed price in writing</h3><p>You know the build fee and the monthly fee before work starts.</p></li>
          <li><h3>You own it</h3><p>Your domain, accounts and data stay in your business’s name.</p></li>
          <li><h3>We keep it running</h3><p>We host it, watch it and improve it, so it isn’t one more thing for you to manage.</p></li>
        </ul></div></section>
      <FormSection title="Tell us what’s eating your week" />
    </main>
  );
}
