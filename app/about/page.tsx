import { CaseBand, FormSection, JsonLd } from "@/components/Bits";
import { crumbLd, meta, orgLd } from "@/lib/site";
export const metadata = meta("/about", "About Quotix", "Quotix builds and runs AI agents, WhatsApp bots, SEO and online clinics for businesses worldwide. Led by Vishesh Gupta, a software engineer from Apple, Deloitte and Vanguard.");
export default function Page() {
  return (<main id="main"><JsonLd graph={[orgLd, crumbLd("About", "/about")]} />
    <section className="hero"><div className="wrap prose"><h1>We build it, then we run it</h1>
      <p>Quotix builds AI agents and bots that take repetitive work off people’s hands, and gets businesses found on Google and in AI answers.</p>
      <p>It’s led by Vishesh Gupta, a software engineer who has worked at Apple, Deloitte and Vanguard. When you call, you talk to the person who’ll build your system.</p>
      <h2>What we believe</h2>
      <p>Software should finish the job. A dashboard that shows you 40 unanswered messages is less useful than an agent that answers them, so that’s what we build.</p>
      <p>We start with the job that costs you the most time, get one agent working properly and then move to the next. You keep ownership of everything: accounts, data and domain.</p>
      <h2>Where we work</h2>
      <p>Everywhere. We work remotely with businesses around the world.</p>
    </div></section><CaseBand /><FormSection title="Talk to Vishesh" interest="AI implementation" /></main>);
}
