"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

type Msg = { role: "user" | "model"; text: string };
const START = ["What can an AI agent do for me?", "How much does it cost?", "How did ALTRcare rank in ChatGPT?"];
const PATHS = /(\/(?:whatsapp-bot|seo|ai-implementation(?:\/(?:customer-support|sales|operations))?|case-studies\/altrcare|online-clinic|clinic-growth|demo|contact|about|privacy)\b|[\w.+-]+@quotixai\.com)/g;

const rich = (t: string) => t.split(PATHS).map((p, i) => i % 2 === 0 ? p : p.includes("@") ? <a className="link" key={i} href={`mailto:${p}`}>{p}</a> : <Link className="link" key={i} href={p}>quotixai.com{p}</Link>);

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const input = useRef<HTMLInputElement>(null), end = useRef<HTMLDivElement>(null), opener = useRef<HTMLButtonElement>(null), was = useRef(false);

  useEffect(() => { if (open) input.current?.focus(); else if (was.current) opener.current?.focus(); was.current = open; }, [open]);
  useEffect(() => { if (!open) return; const k = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); }; addEventListener("keydown", k); return () => removeEventListener("keydown", k); }, [open]);
  useEffect(() => { const b = end.current?.parentElement; if (b) b.scrollTop = b.scrollHeight; }, [msgs, busy]);

  async function send(t: string) {
    t = t.trim(); if (!t || busy) return;
    const next: Msg[] = [...msgs, { role: "user", text: t }];
    setMsgs(next); setText(""); setBusy(true); input.current?.focus();
    let reply = "That didn’t send. Check your connection and try again, or leave your question at /demo.";
    try {
      const r = await fetch("/api/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ messages: next.slice(-9) }) });
      const d = await r.json(); if (d.reply) reply = d.reply;
    } catch {}
    setMsgs([...next, { role: "model", text: reply }]); setBusy(false);
  }

  if (!open) return <button ref={opener} className="btn cw-btn" onClick={() => setOpen(true)}>Ask a question</button>;
  return (
    <section className="cw" aria-label="Chat with Quotix">
      <div className="cw-h"><h2>Quotix assistant</h2><button onClick={() => setOpen(false)}>Close</button></div>
      <div className="cw-b" role="log" aria-live="polite">
        <p>Hi, I’m Quotix’s AI assistant. Ask me about our services, or book a demo to talk to a person.</p>
        {!msgs.length && <div className="cw-q">{START.map(s => <button key={s} onClick={() => send(s)}>{s}</button>)}</div>}
        {msgs.map((m, i) => <p key={i} className={m.role === "user" ? "me" : ""}>{m.role === "user" ? m.text : rich(m.text)}</p>)}
        {busy && <p>Typing</p>}
        <div ref={end} />
      </div>
      <form onSubmit={e => { e.preventDefault(); send(text); }}>
        <input ref={input} value={text} onChange={e => setText(e.target.value)} maxLength={600} aria-label="Your question" placeholder="Type your question" />
        <button className="btn" disabled={busy}>Send</button>
      </form>
      <p className="cw-n">Please don’t share passwords or private details here.</p>
    </section>
  );
}
