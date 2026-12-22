import { INTERESTS } from "@/lib/site";
import { limited, sameSite } from "@/lib/guard";

export const maxDuration = 30;
const clean = (v: unknown, n: number) => (typeof v === "string" ? v.replace(/[\u0000-\u0009\u000b-\u001f]/g, " ").trim().slice(0, n) : "");

export async function POST(req: Request) {
  if (!sameSite(req)) return Response.json({ error: "Not allowed" }, { status: 403 });
  if (limited(req, "lead", 6, 10 * 60_000)) return Response.json({ error: "Too many requests. Try again in a few minutes." }, { status: 429 });
  let b: Record<string, unknown>;
  try { b = await req.json(); } catch { return Response.json({ error: "Invalid request" }, { status: 400 }); }
  if (!b || typeof b !== "object") return Response.json({ error: "Invalid request" }, { status: 400 });
  if (clean(b.website, 200)) return Response.json({ ok: true }); // honeypot

  const lead = {
    name: clean(b.name, 100), business: clean(b.business, 150), phone: clean(b.phone, 25), email: clean(b.email, 150),
    interest: INTERESTS.includes(String(b.interest)) ? String(b.interest) : "Something else",
    message: clean(b.message, 2000), page: clean(b.page, 200), source: clean(b.source, 300),
  };
  const fields: Record<string, string> = {};
  if (lead.name.length < 2) fields.name = "Enter your name";
  if (lead.business.length < 2) fields.business = "Enter your clinic or business name";
  const digits = lead.phone.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 15) fields.phone = "Enter a phone number with at least 10 digits";
  if (lead.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email)) fields.email = "Check this email address";
  if (Object.keys(fields).length) return Response.json({ error: "Check the highlighted fields", fields }, { status: 400 });

  const url = process.env.LEADS_WEBHOOK_URL, token = process.env.LEADS_WEBHOOK_TOKEN;
  if (!url || !token) { console.error("lead form: webhook not configured"); return Response.json({ error: "unavailable" }, { status: 503 }); }
  try {
    const r = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ token, ...lead }), signal: AbortSignal.timeout(20_000) });
    const out = await r.json();
    if (!out.ok) throw new Error(String(out.error));
    return Response.json({ ok: true });
  } catch (e) {
    console.error("lead form: save failed", e instanceof Error ? e.message : "unknown");
    return Response.json({ error: "unavailable" }, { status: 502 });
  }
}
