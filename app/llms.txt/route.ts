import { AI_PAGES, CASE, OFFERS, SITE } from "@/lib/site";
export const dynamic = "force-static";
export function GET() {
  const link = (o: { name: string; slug: string; description: string }) => `- [${o.name}](${SITE.url}/${o.slug}): ${o.description}`;
  const t = `# Quotix

> Quotix builds and runs AI agents, WhatsApp bots, SEO and AI search, and online clinics for businesses worldwide. Led by Vishesh Gupta.

- Pricing: fixed build fee and monthly fee, given in writing after a demo.
- Clinic growth plans: Essential Rs 30,000/month, Growth Rs 45,000/month, Flagship Rs 75,000/month (3-month minimum, ad spend extra). One-time setup Rs 17,000.
- Contact: ${SITE.email}

## Services
${OFFERS.map(link).join("\n")}
- [Clinic growth plans](${SITE.url}/clinic-growth): reels, WhatsApp reminders and search upkeep for clinics

## AI agents
${AI_PAGES.map(link).join("\n")}

## Case study
- [ALTRcare](${SITE.url}${CASE.path}): ${CASE.stats.map(s => s.n + " " + s.d).join("; ")} (October 2026)

## Company
- [About](${SITE.url}/about)
- [Book a demo](${SITE.url}/demo)
`;
  return new Response(t, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
