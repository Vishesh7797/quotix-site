import { OFFERS, SITE } from "@/lib/site";
export const dynamic = "force-static";
export function GET() {
  const t = `# Quotix\n\n> Quotix is a small team in Indore, India, led by Vishesh Gupta. It builds and runs WhatsApp bots, SEO and AI search, AI tools and online clinics for clinics and small businesses in India.\n\n- Clinic growth plans: Essential Rs 30,000/month, Growth Rs 45,000/month, Flagship Rs 75,000/month (3-month minimum, ad spend extra). One-time setup Rs 17,000.\n- Other services: fixed price in writing after a demo.\n- Fees never depend on patient numbers or referrals. Rankings and results are not guaranteed.\n- Contact: ${SITE.email}\n\n## Pages\n${OFFERS.map(o => `- [${o.name}](${SITE.url}/${o.slug}): ${o.description}`).join("\n")}\n- [Clinic growth plans](${SITE.url}/clinic-growth): reels, WhatsApp reminders and search upkeep for clinics\n- [About](${SITE.url}/about)\n- [Book a demo](${SITE.url}/demo)\n`;
  return new Response(t, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
