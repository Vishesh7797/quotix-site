import type { Faq } from "@/lib/site";
import LeadForm from "./LeadForm";

export const JsonLd = ({ graph }: { graph: object[] }) => (
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c") }} />
);
export const FaqList = ({ faqs }: { faqs: Faq[] }) => (
  <div className="faq">{faqs.map(f => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div>
);
export const FormSection = ({ title, interest, children, top }: { title: string; interest?: string; top?: boolean; children?: React.ReactNode }) => (
  <section className="formsec" id="demo"><div className="wrap two">
    <div>{top ? <h1 style={{ fontSize: "clamp(40px,5vw,60px)" }}>{title}</h1> : <h2>{title}</h2>}<p className="lead">{children || "Tell us a little about your business. We’ll get in touch to set up a short call, show you something relevant and tell you honestly if it isn’t worth doing."}</p></div>
    <LeadForm interest={interest} />
  </div></section>
);
