import { FormSection, JsonLd } from "@/components/Bits";
import { crumbLd, meta, orgLd } from "@/lib/site";
export const metadata = meta("/about", "About Quotix, Indore", "Quotix is a small team in Indore led by Vishesh Gupta, a software engineer and founder of ALTRcare. We build and run WhatsApp bots, SEO, AI tools and online clinics.");
export default function Page() {
  return (<main id="main"><JsonLd graph={[orgLd, crumbLd("About", "/about")]} />
    <section className="hero"><div className="wrap prose"><h1>We build it, then we run it</h1>
      <p>Quotix is led by Vishesh Gupta, a software engineer who worked at Apple, Deloitte and Vanguard before moving back to India to start his own company.</p>
      <p>That company is ALTRcare, a doctor-led online clinic based in Indore. A small team can’t answer every message, chase every follow-up and write every article by hand, so Vishesh built systems to do it: a WhatsApp bot, a booking flow, patient records and a website that search engines and AI assistants can read.</p>
      <p>Other doctors and business owners have the same problems. Quotix builds those systems for them.</p>
      <h2>How we decide what to build</h2>
      <p>We start with the job that costs you the most time or the most enquiries. We build the smallest thing that fixes it, check that it works and only then suggest anything else. If you don’t need us, we’ll tell you.</p>
    </div></section><FormSection title="Talk to Vishesh" interest="Something else" /></main>);
}
