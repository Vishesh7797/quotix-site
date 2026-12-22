import Image from "next/image";
import Link from "next/link";
import { CASE, type Faq } from "@/lib/site";
import LeadForm from "./LeadForm";

export const JsonLd = ({ graph }: { graph: object[] }) => (
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c") }} />
);
export const FaqList = ({ faqs }: { faqs: Faq[] }) => (
  <div className="faq">{faqs.map(f => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div>
);
export const FormSection = ({ title, interest, children, top }: { title: string; interest?: string; top?: boolean; children?: React.ReactNode }) => (
  <section className="formsec" id="demo"><div className="wrap two">
    <div>{top ? <h1 style={{ fontSize: "clamp(40px,5vw,60px)" }}>{title}</h1> : <h2>{title}</h2>}<p className="lead">{children || "Tell us a little about your business. We’ll set up a short call, show you something built for a business like yours and send a fixed price in writing."}</p></div>
    <LeadForm interest={interest} />
  </div></section>
);
export const CaseBand = () => (
  <section className="dark"><div className="wrap two">
    <div><Image className="cs-logo-w" src="/altrcare/logo-white.webp" alt="ALTRcare" width={560} height={86} unoptimized /><h2>How ALTRcare gets recommended by ChatGPT</h2><p className="lead" style={{ color: "#dbe1e9", marginTop: 18 }}>ALTRcare is an online clinic in India. Ask ChatGPT for the best in its category and it regularly appears alongside far bigger names. In some answers it comes in above Tata 1mg and Apollo.</p>
      <p style={{ marginTop: 24 }}><Link className="link" href={CASE.path}>Read the case study</Link></p></div>
    <dl>{CASE.stats.map(s => <div key={s.n}><dt>{s.n}</dt><dd>{s.d}</dd></div>)}</dl>
  </div></section>
);
