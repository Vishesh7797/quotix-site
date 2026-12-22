import { meta, SITE } from "@/lib/site";
export const metadata = meta("/privacy", "Privacy", "What Quotix collects through the forms and chat on this website, why, and how to have it deleted.");
export default function Page() { return <main id="main"><section className="hero"><div className="wrap prose"><h1>Privacy</h1>
  <p>Last updated 23 December 2026.</p>
  <h2>What we collect</h2><p>When you send a form, we keep the details you type, the page you sent it from and the site or campaign that brought you here.</p>
  <h2>How we use it</h2><p>To reply to you and discuss the work you asked about. We don’t sell your details or add you to mailing lists.</p>
  <h2>Where it goes</h2><p>Form details are saved in Google Sheets and emailed to our team. The website is hosted by Vercel.</p>
  <h2>The chat assistant</h2><p>Messages you type in the chat are sent to Google’s Gemini service to write a reply. We don’t save the conversation in our own records. Please don’t share health information or anything confidential there.</p>
  <h2>Seeing or deleting your details</h2><p>Email <a className="link" href={`mailto:${SITE.email}`}>{SITE.email}</a> and we’ll send you what we hold, correct it or delete it.</p>
</div></section></main>; }
