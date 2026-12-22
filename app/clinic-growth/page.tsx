import Link from "next/link";
import { FaqList, FormSection, JsonLd } from "@/components/Bits";
import { CLINIC_FAQS, crumbLd, faqLd, meta, orgLd, SITE } from "@/lib/site";

const PLANS = [
  { n: "Essential", p: "30,000", f: ["5 reels a month from your footage", "Carousels, stories and festival posts", "Posting on your accounts", "WhatsApp reminders and follow-ups for existing patients", "Monthly AI search upkeep", "Monthly report"] },
  { n: "Growth", p: "45,000", f: ["Everything in Essential", "10 reels a month instead of 5", "Review requests on WhatsApp after visits", "Google Business Profile management", "2 blogs a month"] },
  { n: "Flagship", p: "75,000", f: ["Everything in Growth", "15 reels a month, also posted as YouTube Shorts", "Recall campaigns for lapsed patients", "4 blogs a month instead of 2", "A second location or doctor", "Ads management (ad spend extra)", "Monthly review call"] },
];
const D = "Reels from your own footage, WhatsApp reminders and Google and AI search upkeep for clinics in Indore. Fixed plans from ₹30,000 a month, no commission.";
export const metadata = meta("/clinic-growth", "Clinic Marketing Plans in Indore from ₹30,000 a Month", D);

export default function Page() {
  return (
    <main id="main">
      <JsonLd graph={[orgLd, crumbLd("Clinic growth plans", "/clinic-growth"), faqLd(CLINIC_FAQS), { "@type": "Service", name: "Clinic growth plans", description: D, url: SITE.url + "/clinic-growth", provider: { "@id": SITE.url + "/#org" }, areaServed: { "@type": "City", name: "Indore" }, offers: PLANS.map(p => ({ "@type": "Offer", name: p.n, price: p.p.replace(",", ""), priceCurrency: "INR", description: p.f.join(". ") })) }]} />
      <section className="hero"><div className="wrap"><nav className="crumb" aria-label="Breadcrumb"><Link href="/">Home</Link> / Clinic growth plans</nav>
        <h1 style={{ maxWidth: "15ch" }}>Your clinic, found online and remembered after the visit</h1>
        <p className="lead">You record a few clips on your phone. We turn them into reels, keep you visible on Google and in AI search, and remind patients to come back on WhatsApp. For dermatology, dental, IVF, hair transplant and cosmetic clinics.</p>
        <div className="ctas"><a className="btn" href="#demo">Get a free audit</a></div></div></section>
      <section className="sec"><div className="wrap"><div className="head"><h2>One fixed monthly fee</h2><p className="lead">Our fee never depends on how many patients you see. Every plan has a 3-month minimum.</p></div>
        <div className="plans">{PLANS.map((p, i) => <div key={p.n} className={i === 1 ? "plan mid" : "plan"}><h3>{p.n}</h3><p className="price">₹{p.p} <small>a month</small></p><ul>{p.f.map(x => <li key={x}>{x}</li>)}</ul><a className={i === 1 ? "btn light" : "btn line"} href="#demo">Ask about {p.n}</a></div>)}</div>
        <div className="setup"><b>₹17,000 once</b><p>Setup: a 5-page website, 5 blog posts, your Google Business Profile and AI search setup. Credited against your first month if you start a plan within 30 days.</p></div>
        <p className="fine">Domain and hosting are billed at actual cost and registered in your clinic’s name. Up to 5,000 WhatsApp reminder messages a month are included. Promotional messages and anything beyond that are billed at actual cost.</p></div></section>
      <section className="sec"><div className="wrap"><div className="head"><h2>About an hour a month of your time</h2></div><ol className="steps">
        <li><h3>Free audit</h3><p>We check how you show up on Google, Maps and AI assistants, and send you the first things to fix.</p></li>
        <li><h3>Setup</h3><p>Website, Google profile, WhatsApp assistant and content plan. You approve each one.</p></li>
        <li><h3>You record</h3><p>We send topics. You shoot short clips and share them by a fixed date each month.</p></li>
        <li><h3>We run it</h3><p>Editing, posting, reminders and upkeep, with a plain report every month.</p></li></ol></div></section>
      <section className="sec"><div className="wrap two"><div><h2>Questions doctors ask</h2></div><FaqList faqs={CLINIC_FAQS} /></div></section>
      <FormSection title="See how your clinic shows up today" interest="Clinic growth plan">Send your clinic’s name and city. We’ll check Google, Maps, ChatGPT, Gemini and your website, then share the three things to fix first.</FormSection>
    </main>
  );
}
