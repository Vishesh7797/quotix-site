import { FormSection } from "@/components/Bits";
import { meta, SITE } from "@/lib/site";
export const metadata = meta("/contact", "Contact Quotix", "Contact Quotix about AI agents, WhatsApp bots, SEO or an online clinic. We work with businesses worldwide. Send a message or email vishesh@quotixai.com.");
export default function Page() { return <main id="main"><FormSection title="Contact us" interest="Something else" top>Send a message here, or email <a className="link" href={`mailto:${SITE.email}`}>{SITE.email}</a>. We work with businesses anywhere in the world.</FormSection></main>; }
