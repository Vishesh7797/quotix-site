# quotixai.com

Next.js site. Page copy, case study figures, FAQs and SEO text live in `lib/site.ts`.

## Settings (Vercel > Project > Environment Variables)
- `GEMINI_API_KEY`: chat assistant. If Google is down, the chat falls back to short built-in answers.
- `GEMINI_MODELS` (optional): comma-separated model names, tried in order.
- `LEADS_WEBHOOK_URL`, `LEADS_WEBHOOK_TOKEN`: demo form. The Google Sheet script is in `apps-script/leads.gs`.

Run locally with `npm install` and `npm run dev`.
