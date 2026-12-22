"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { INTERESTS, SITE } from "@/lib/site";

type Values = Record<string, string>;

export default function LeadForm({ interest = "" }: { interest?: string }) {
  const [state, setState] = useState<"idle" | "sending" | "done" | "failed">("idle");
  const [errors, setErrors] = useState<Values>({});
  const [note, setNote] = useState("");
  const [mail, setMail] = useState("");
  const form = useRef<HTMLFormElement>(null);
  const done = useRef<HTMLHeadingElement>(null);
  useEffect(() => { if (state === "done") done.current?.focus(); }, [state]);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state === "sending") return;
    const v = Object.fromEntries(new FormData(e.currentTarget)) as Values;
    setState("sending"); setErrors({}); setNote("");
    const q = new URLSearchParams(location.search);
    const source = ["utm_source", "utm_medium", "utm_campaign"].map(k => q.get(k)).filter(Boolean).join(" / ") || document.referrer.split("?")[0];
    try {
      const r = await fetch("/api/lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...v, page: location.pathname, source }) });
      const out = await r.json();
      if (r.ok && out.ok) return setState("done");
      if (out.fields) {
        setErrors(out.fields); setState("idle");
        form.current?.querySelector<HTMLElement>(`[name=${Object.keys(out.fields)[0]}]`)?.focus();
        return;
      }
      if (r.status === 429) { setNote(out.error); return setState("idle"); }
      throw new Error();
    } catch {
      const body = `Name: ${v.name}\nBusiness: ${v.business}\nPhone: ${v.phone}\nInterested in: ${v.interest}\n\n${v.message}`;
      setMail(`mailto:${SITE.email}?subject=${encodeURIComponent("Demo request: " + v.business)}&body=${encodeURIComponent(body)}`);
      setState("failed");
    }
  }

  if (state === "done") return (
    <div className="done"><h2 ref={done} tabIndex={-1}>Request received</h2>
      <p>We’ll call or message you on the number you gave us to set up a time. If it’s urgent, email <a className="link" href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p></div>
  );

  const field = (name: string, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}, optional = false) => (
    <div className="f">
      <label htmlFor={name}>{label} {optional && <small>(optional)</small>}</label>
      <input id={name} name={name} required={!optional} aria-invalid={!!errors[name]} aria-describedby={errors[name] ? name + "-e" : undefined} {...props} />
      {errors[name] && <span className="err" id={name + "-e"}>{errors[name]}</span>}
    </div>
  );

  return (
    <form className="lead-form" ref={form} onSubmit={submit} noValidate>
      {field("name", "Your name", { autoComplete: "name", maxLength: 100 })}
      {field("business", "Clinic or business name", { autoComplete: "organization", maxLength: 150 })}
      {field("phone", "Phone or WhatsApp number", { type: "tel", inputMode: "tel", autoComplete: "tel", maxLength: 25 })}
      {field("email", "Email", { type: "email", autoComplete: "email", maxLength: 150 }, true)}
      <div className="f full"><label htmlFor="interest">What do you want help with?</label>
        <select id="interest" name="interest" defaultValue={interest || INTERESTS[0]}>{INTERESTS.map(i => <option key={i}>{i}</option>)}</select></div>
      <div className="f full"><label htmlFor="message">What’s happening today? <small>(optional)</small></label>
        <textarea id="message" name="message" maxLength={2000} placeholder="For example: we get about 20 WhatsApp enquiries a day and reply to half of them" /></div>
      <div className="f trap" aria-hidden="true"><label htmlFor="website">Leave this empty</label><input id="website" name="website" tabIndex={-1} autoComplete="off" /></div>
      <div role="alert" style={{ display: "contents" }}>
        {note && <p className="note">{note}</p>}
        {state === "failed" && <p className="note">Your request wasn’t saved. <a className="link" href={mail}>Send it by email instead</a>; your answers are already filled in.</p>}
      </div>
      <div className="form-foot">
        <button className="btn" disabled={state === "sending"}>{state === "sending" ? "Sending" : "Request a demo"}</button>
        <p>We use these details only to reply to you. <Link href="/privacy">Privacy</Link></p>
      </div>
    </form>
  );
}
