import { FormSection, JsonLd } from "@/components/Bits";
import { WhatsAppDemo } from "@/components/Demos";
import { OfferList } from "@/components/OfferPage";
import { meta, orgLd, SITE } from "@/lib/site";

export const metadata = meta("/", "Quotix | WhatsApp Bots, SEO and AI for Clinics and Businesses in India", "Quotix builds WhatsApp bots, SEO and AI search, AI tools and online clinics for clinics and small businesses in India, then keeps them running. Based in Indore.");

export default function Home() {
  return (
    <main id="main">
      <JsonLd graph={[orgLd, { "@type": "WebSite", name: "Quotix", alternateName: "Quotix AI", url: SITE.url }]} />
      <section className="hero"><div className="wrap split">
        <div><h1>Your next customer will message at 11 pm. Something should reply.</h1>
          <p className="lead">Quotix builds WhatsApp bots, search visibility, AI tools and online clinics for clinics and small businesses in India. We set them up, run them and fix them when they need it.</p>
          <div className="ctas"><a className="btn" href="#demo">Book a demo</a><a className="btn line" href="#services">See what we build</a></div></div>
        <WhatsAppDemo />
      </div></section>
      <section className="sec" id="services"><div className="wrap"><div className="head"><h2>What we can build for you</h2></div><OfferList /></div></section>
      <section className="dark"><div className="wrap two">
        <div><h2>We use all of this in our own company</h2><p className="lead" style={{ color: "#dbe1e9", marginTop: 18 }}>ALTRcare is a doctor-led online clinic run by a small team in Indore. Its bot, website, bookings and back office were built by the same founder, and patients use them every day.</p></div>
        <div><dl>
          <div><dt>100+</dt><dd>articles published to answer patients’ questions</dd></div>
          <div><dt>5,800+</dt><dd>citations in Bing’s AI answers over six months</dd></div>
          <div><dt>#1</dt><dd>on ChatGPT’s list when we asked for the “best online GLP‑1 programs in India”</dd></div>
        </dl><p className="src">ALTRcare’s own figures, October 2026. AI answers change from day to day and person to person. Your results will differ.</p></div>
      </div></section>
      <section className="sec" style={{ borderTop: 0 }}><div className="wrap two"><div><h2>What working with us is like</h2></div>
        <ul className="rows">
          <li><h3>You talk to the builder</h3><p>The person on your first call is the one who builds it.</p></li>
          <li><h3>A fixed price in writing</h3><p>You know the build fee and the monthly fee before any work starts. No commission on your sales or patients.</p></li>
          <li><h3>You own it</h3><p>Your domain, accounts and data stay in your business’s name.</p></li>
          <li><h3>We tell you no</h3><p>If a spreadsheet would do the job, we’ll say so on the call.</p></li>
        </ul></div></section>
      <FormSection title="Show us where enquiries or hours are slipping away" />
    </main>
  );
}
