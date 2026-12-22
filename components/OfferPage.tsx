import Link from "next/link";
import { crumbLd, faqLd, OFFERS, orgLd, SITE } from "@/lib/site";
import { FaqList, FormSection, JsonLd } from "./Bits";
import { ClinicDemo, SearchDemo, WhatsAppDemo, WorkDemo } from "./Demos";

const DEMO = { "whatsapp-bot": WhatsAppDemo, seo: SearchDemo, "ai-implementation": WorkDemo, "online-clinic": ClinicDemo } as Record<string, () => React.JSX.Element>;

export default function OfferPage({ slug }: { slug: string }) {
  const o = OFFERS.find(x => x.slug === slug)!;
  const Demo = DEMO[slug];
  return (
    <main id="main">
      <JsonLd graph={[orgLd, crumbLd(o.name, "/" + slug), faqLd(o.faqs),
        { "@type": "Service", name: o.name, serviceType: o.name, description: o.description, url: `${SITE.url}/${slug}`, provider: { "@id": SITE.url + "/#org" }, areaServed: { "@type": "Country", name: "India" } }]} />
      <section className="hero"><div className="wrap split">
        <div><nav className="crumb" aria-label="Breadcrumb"><Link href="/">Home</Link> / {o.name}</nav>
          <h1>{o.h1}</h1><p className="lead">{o.lead}</p>
          <div className="ctas"><a className="btn" href="#demo">{slug === "seo" ? "Get a free audit" : "Book a demo"}</a><a className="btn line" href="#how">How it works</a></div></div>
        <Demo />
      </div></section>
      <section className="sec"><div className="wrap two"><div><h2>{o.doesTitle}</h2></div>
        <ul className="rows">{o.does.map(d => <li key={d.t}><h3>{d.t}</h3><p>{d.d}</p></li>)}</ul></div></section>
      <section className="sec" id="how"><div className="wrap"><div className="head"><h2>{o.stepsTitle}</h2></div>
        <ol className="steps">{o.steps.map(s => <li key={s.t}><h3>{s.t}</h3><p>{s.d}</p></li>)}</ol></div></section>
      <section className="dark"><div className="wrap two"><h2>{o.proof.t}</h2><div><p className="lead" style={{ color: "#dbe1e9" }}>{o.proof.d}</p>
        <p className="src">ALTRcare is a separate business with the same founder. Your results will differ.</p></div></div></section>
      <section className="sec" style={{ borderTop: 0 }}><div className="wrap fit">
        <div><h2>A good fit if</h2><ul>{o.fit.map(x => <li key={x}>{x}</li>)}</ul></div>
        <div><h2>Not for you if</h2><ul>{o.notFit.map(x => <li key={x}>{x}</li>)}</ul></div></div></section>
      <section className="sec"><div className="wrap two"><div><h2>Questions people ask</h2></div><FaqList faqs={o.faqs} /></div></section>
      <FormSection title={o.formTitle} interest={o.name} />
      <section className="sec" style={{ borderTop: 0 }}><div className="wrap"><div className="head"><h2>Other things we do</h2></div><OfferList skip={slug} /></div></section>
    </main>
  );
}
export function OfferList({ skip }: { skip?: string }) {
  return <div className="offers">
    {OFFERS.filter(o => o.slug !== skip).map(o => <Link key={o.slug} href={"/" + o.slug}><b>{o.name}</b><span>{o.line}</span><em>See how</em></Link>)}
    <Link href="/clinic-growth"><b>Clinic growth plans</b><span>Reels, reminders and search for clinics, on one monthly fee.</span><em>See plans</em></Link>
  </div>;
}
