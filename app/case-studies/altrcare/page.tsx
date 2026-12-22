import Image from "next/image";
import Link from "next/link";
import { FormSection, JsonLd } from "@/components/Bits";
import { CASE, crumbLd, meta, orgLd, SITE } from "@/lib/site";

const D = "How ALTRcare, a doctor-led online GLP-1 clinic in India, came to be named in 7 of 8 ChatGPT answers, and the search work and AI agents behind it.";
export const metadata = meta(CASE.path, "Case Study: How ALTRcare Ranks in ChatGPT", D, { url: "/altrcare/og.png", alt: "Quotix case study: how ALTRcare gets recommended by ChatGPT" });

export default function Page() {
  return (
    <main id="main">
      <JsonLd graph={[orgLd, crumbLd("ALTRcare case study", CASE.path), { "@type": "Article", headline: "How ALTRcare gets recommended by ChatGPT", description: D, url: SITE.url + CASE.path, about: { "@type": "MedicalOrganization", name: "ALTRcare", url: "https://www.altrcare.com", logo: SITE.url + "/altrcare/logo-green.webp" }, image: SITE.url + "/altrcare/og.png", datePublished: "2026-12-23", author: { "@id": SITE.url + "/#org" }, publisher: { "@id": SITE.url + "/#org" } }]} />
      <section className="hero"><div className="wrap"><nav className="crumb" aria-label="Breadcrumb"><Link href="/">Home</Link> / Case study</nav>
        <div className="split cs-hero"><div>
        <a className="cs-logo" href="https://www.altrcare.com"><Image src="/altrcare/logo-green.webp" alt="ALTRcare" width={560} height={86} priority unoptimized /></a>
        <h1>How ALTRcare gets recommended by ChatGPT</h1>
        <p className="lead"><a className="link" href="https://www.altrcare.com">ALTRcare</a> is a doctor-led online GLP-1 clinic that treats patients across India by video. It competes with hospital chains and health apps that have far bigger budgets. In some ChatGPT answers it now comes in above Tata 1mg and Apollo.</p></div>
        <div className="cs-shots">
          <Image className="cs-desk" src="/altrcare/home.webp" alt="The ALTRcare home page on a laptop" width={1400} height={783} priority sizes="(max-width:900px) 100vw, 560px" />
          <Image className="cs-phone" src="/altrcare/doctors.webp" alt="The ALTRcare doctors page on a phone, with each doctor’s registration number" width={600} height={1200} sizes="190px" />
        </div></div></div></section>
      <section className="dark"><div className="wrap two"><h2>The results</h2><div><dl>{CASE.stats.map((s, i) => <div key={s.n}><dt>{s.n}</dt><dd>{i === 0 ? "ChatGPT answers named ALTRcare when asked for the best online GLP-1 programs in India" : s.d}</dd></div>)}</dl><p className="src">Measured October 2026</p></div></div></section>
      <section className="sec" style={{ borderTop: 0 }}><div className="wrap two"><div><h2>The problem</h2></div><div className="prose">
        <p>A new clinic with a small team had two jobs to do at once. It had to get found next to companies everyone already knows, and it had to look after every patient without hiring a large staff.</p>
        <p>Outspending the big names was never going to work. Being the clearest answer to a patient’s question could.</p></div></div></section>
      <section className="sec"><div className="wrap two"><div><h2>Getting found</h2></div><ul className="rows">
        <li><h3>Answer first</h3><p>More than 100 <a className="link" href="https://www.altrcare.com/blog">articles</a>, each opening with a direct answer to one question patients ask.</p></li>
        <li><h3>Facts in the open</h3><p><a className="link" href="https://www.altrcare.com/pricing">Prices</a>, <a className="link" href="https://www.altrcare.com/doctors">doctors</a> and their registration details are on the page, so an assistant has something solid to quote.</p></li>
        <li><h3>Built for machines too</h3><p>Structured data, an AI-readable site summary and instant indexing for every new page.</p></li>
        <li><h3>Checked every week</h3><p>The same buyer questions go to ChatGPT each week, and gaps become the next articles.</p></li></ul></div></section>
      <section className="sec"><div className="wrap two"><div><h2>Running the clinic</h2></div><ul className="rows">
        <li><h3>A WhatsApp agent</h3><p>Reminds patients about treatment days, logs their progress and reads photos of their meals.</p></li>
        <li><h3>Booking to follow-up</h3><p>Leads, video consults, payments and follow-ups move through one joined-up system.</p></li>
        <li><h3>Paperwork</h3><p>Prescriptions, invoices, lab reports and consult notes are generated and filed to each patient’s record.</p></li>
        <li><h3>Daily briefings</h3><p>Agents check the numbers, watch the systems and send the team what needs attention.</p></li></ul></div></section>
      <section className="sec"><div className="wrap"><div className="head"><h2>What we’d build for you</h2></div><div className="offers">
        <Link href="/seo"><b>SEO and AI search</b><span>The same approach to getting found, for your business.</span><em>See how</em></Link>
        <Link href="/ai-implementation"><b>AI implementation</b><span>Agents that take the repetitive work off your team.</span><em>See how</em></Link>
        <Link href="/online-clinic"><b>Online clinic</b><span>The full setup, under your own name.</span><em>See how</em></Link></div></div></section>
      <FormSection title="See what ChatGPT says about your business" interest="SEO and AI search">Send us your business name and website. We’ll ask ChatGPT and Google the questions your customers ask, and show you who gets recommended.</FormSection>
    </main>
  );
}
