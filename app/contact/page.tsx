import { FormSection } from "@/components/Bits";
import { meta, SITE } from "@/lib/site";
export const metadata = meta("/contact", "Contact Quotix", "Contact Quotix in Indore, India about WhatsApp bots, SEO, AI implementation or an online clinic. Send a message or email vishesh@quotixai.com.");
export default function Page() { return <main id="main"><FormSection title="Contact us" interest="Something else" top>Send a message here, or email <a className="link" href={`mailto:${SITE.email}`}>{SITE.email}</a>. We’re based in Indore and work with businesses across India.</FormSection></main>; }
