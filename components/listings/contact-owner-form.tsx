"use client";

import { useState } from "react";
import { Loader2, CheckCircle2 } from "lucide-react";

export function ContactOwnerForm({ listingId }: { listingId: number }) {
  const [state, setState] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "I'm interested in this property — please get in touch." });

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState("loading");
    try {
      const r = await fetch("/api/leads", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ listingId, ...form }),
      });
      if (!r.ok) throw new Error();
      setState("done");
    } catch {
      setState("error");
    }
  }

  if (state === "done") {
    return (
      <div className="text-center py-6">
        <CheckCircle2 className="h-10 w-10 mx-auto text-accent-dark" />
        <div className="mt-2 font-medium">Enquiry sent</div>
        <p className="text-sm text-ink/60 mt-1">The owner will be in touch shortly.</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-3">
      <div>
        <label className="label">Your name</label>
        <input required className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
      </div>
      <div>
        <label className="label">Email</label>
        <input required type="email" className="input" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
      </div>
      <div>
        <label className="label">Phone (optional)</label>
        <input className="input" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
      </div>
      <div>
        <label className="label">Message</label>
        <textarea rows={3} className="input" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
      </div>
      <button disabled={state === "loading"} className="btn-primary w-full">
        {state === "loading" ? <Loader2 className="h-4 w-4 animate-spin" /> : "Send enquiry"}
      </button>
      {state === "error" && <p className="text-sm text-red-600">Something went wrong. Try again.</p>}
      <p className="text-xs text-ink/50 text-center">By sending you agree to our terms. No spam.</p>
    </form>
  );
}
