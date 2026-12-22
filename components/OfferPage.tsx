import Link from "next/link";
import { AI_PAGES, crumbLd, faqLd, OFFERS, orgLd, SITE } from "@/lib/site";
import { CaseBand, FaqList, FormSection, JsonLd } from "./Bits";
import { ClinicDemo, OpsDemo, SalesDemo, SearchDemo, SupportDemo, TraceDemo, WhatsAppDemo } from "./Demos";

const DEMO = { "whatsapp-bot": WhatsAppDemo, seo: SearchDemo, "ai-implementation": TraceDemo, "online-clinic": ClinicDemo,
  "ai-implementation/customer-support": SupportDemo, "ai-implementation/sales": SalesDemo, "ai-implementation/operations": OpsDemo } as Record<string, () => React.JSX.Element>;

export default function OfferPage({ slug, children }: { slug: string; children?: React.ReactNode }) {
  const o = [...OFFERS, ...AI_PAGES].find(x => x.slug === slug)!;
  const isAi = slug.startsWith("ai-implementation"), isSub = slug.includes("/");
  const Demo = DEMO[slug];
  const crumbs = crumbLd(o.name, "/" + slug);
  if (isSub) crumbs.itemListElement.splice(1, 1, { "@type": "ListItem", position: 2, name: "AI implementation", item: SITE.url + "/ai-implementation" }, { "@type": "ListItem", position: 3, name: o.name, item: `${SITE.url}/${slug}` });
  return (
    <main id="main">
      <JsonLd graph={[orgLd, crumbs, faqLd(o.faqs), { "@type": "Service", name: o.name, serviceType: o.name, description: o.description, url: `${SITE.url}/${slug}`, provider: { "@id": SITE.url + "/#org" }, areaServed: "Worldwide" }]} />
      <section className="hero"><div className="wrap split">
        <div><nav className="crumb" aria-label="Breadcrumb"><Link href="/">Home</Link> / {isSub && <><Link href="/ai-implementation">AI implementation</Link> / </>}{o.name}</nav>
          <h1>{o.h1}</h1><p className="lead">{o.lead}</p>
          <div className="ctas"><a className="btn" href="#demo">{slug === "seo" ? "Get a free audit" : "Book a demo"}</a><a className="btn line" href="#how">How it works</a></div></div>
        <Demo />
      </div></section>
      {o.does.length > 0 && <section className="sec"><div className="wrap two"><div><h2>{o.doesTitle}</h2></div>
        <ul className="rows">{o.does.map(d => <li key={d.t}><h3>{d.t}</h3><p>{d.d}</p></li>)}</ul></div></section>}
      {children}
      <section className="sec" id="how"><div className="wrap"><div className="head"><h2>{o.stepsTitle}</h2></div>
        <ol className="steps">{o.steps.map(s => <li key={s.t}><h3>{s.t}</h3><p>{s.d}</p></li>)}</ol></div></section>
      <CaseBand />
      <section className="sec" style={{ borderTop: 0 }}><div className="wrap two"><div><h2>Questions people ask</h2></div><FaqList faqs={o.faqs} /></div></section>
      <FormSection title={o.formTitle} interest={isAi ? "AI implementation" : o.name} />
      <section className="sec" style={{ borderTop: 0 }}><div className="wrap"><div className="head"><h2>{isSub ? "More agents and services" : "Other things we do"}</h2></div><OfferList skip={slug} agents={isSub} /></div></section>
    </main>
  );
}
export function OfferList({ skip, agents }: { skip?: string; agents?: boolean }) {
  return <div className="offers">
    {[...(agents ? AI_PAGES : []), ...OFFERS].filter(o => o.slug !== skip).map(o => <Link key={o.slug} href={"/" + o.slug}><b>{o.name}</b><span>{o.line}</span><em>See how</em></Link>)}
    {!agents && <Link href="/clinic-growth"><b>Clinic growth plans</b><span>Reels, reminders and search for clinics, on one monthly fee.</span><em>See plans</em></Link>}
  </div>;
}
