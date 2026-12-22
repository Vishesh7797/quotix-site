import Link from "next/link";
import OfferPage from "@/components/OfferPage";
import { AI_PAGES, meta, OFFERS } from "@/lib/site";

const o = OFFERS.find(x => x.slug === "ai-implementation")!;
export const metadata = meta("/ai-implementation", o.title, o.description);

const TEAMS = [
  { t: "Marketing", d: "Turn one recording into posts, emails and articles. Watch ad spend and flag what’s wasting money." },
  { t: "Finance", d: "Match invoices, chase late payments, sort expenses and prepare the month-end pack." },
  { t: "Hiring and HR", d: "Sort applications against the job, schedule interviews and answer staff policy questions." },
  { t: "Leadership", d: "One morning message with the numbers, what changed and the decisions waiting for you." },
];
const FIELDS = [
  { t: "Clinics and healthcare", d: "Enquiries, bookings, reminders, patient records and report summaries for the doctor to review." },
  { t: "Online shops", d: "Order questions, returns, stock alerts, product descriptions and review replies." },
  { t: "Agencies and consultants", d: "Client reports, meeting notes, proposals and project updates." },
  { t: "Property and construction", d: "Lead replies, viewing schedules, quotes, supplier bills and site paperwork." },
  { t: "Law, accounting and finance", d: "Client intake, document checks, deadline tracking and first drafts for a professional to review." },
];
export default function Page() {
  return (
    <OfferPage slug="ai-implementation">
      <section className="sec"><div className="wrap"><div className="head"><h2>Start with the team that’s stretched</h2></div>
        <div className="offers">{AI_PAGES.map(a => <Link key={a.slug} href={"/" + a.slug}><b>{a.name}</b><span>{a.line}</span><em>See how</em></Link>)}</div></div></section>
      <section className="sec"><div className="wrap two"><div><h2>Agents for the rest of the business</h2></div>
        <ul className="rows">{TEAMS.map(d => <li key={d.t}><h3>{d.t}</h3><p>{d.d}</p></li>)}</ul></div></section>
      <section className="sec"><div className="wrap two"><div><h2>What it looks like in your industry</h2></div>
        <ul className="rows">{FIELDS.map(d => <li key={d.t}><h3>{d.t}</h3><p>{d.d}</p></li>)}</ul></div></section>
      <section className="sec"><div className="wrap two"><div><h2>Works inside the tools you have</h2><p className="lead">No new system for your team to learn.</p></div>
        <ul className="tags">{["Gmail", "Outlook", "Google Sheets", "Excel", "Slack", "WhatsApp", "HubSpot", "Salesforce", "Zoho", "Shopify", "Stripe", "Razorpay", "QuickBooks", "Notion", "Google Ads", "Meta Ads"].map(x => <li key={x}>{x}</li>)}</ul></div></section>
      <section className="sec"><div className="wrap two"><div><h2>You stay in charge</h2></div>
        <ul className="rows">
          <li><h3>You set the limits</h3><p>What it may do alone, what needs approval and what it must never touch.</p></li>
          <li><h3>Everything is logged</h3><p>Every message, change and decision, in plain language you can check.</p></li>
          <li><h3>You can stop it</h3><p>One switch pauses an agent, and your team picks up where it left off.</p></li>
          <li><h3>We watch it</h3><p>We monitor every agent we run and fix problems as they come up.</p></li>
        </ul></div></section>
    </OfferPage>
  );
}
