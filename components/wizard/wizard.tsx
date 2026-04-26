"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2, Loader2, Upload, X } from "lucide-react";
import { cn } from "@/lib/utils";

const STEPS = ["Address", "Details", "Description", "Photos", "Pay"];

const FEATURES = [
  "Air conditioning", "Dishwasher", "Built-in wardrobes", "Balcony",
  "Garden", "Pool", "Garage", "City views", "Open plan living",
  "Renovated kitchen", "Hardwood floors", "Pet friendly",
];

type Form = {
  address: string;
  suburb: string;
  state: string;
  postcode: string;
  lat?: number;
  lng?: number;
  mode: "sale" | "rent";
  type: string;
  priceCents: number;
  beds: number;
  baths: number;
  parking: number;
  buildingSqm?: number;
  landSqm?: number;
  yearBuilt?: number;
  title: string;
  description: string;
  features: string[];
  photos: string[];
};

const empty: Form = {
  address: "", suburb: "", state: "NSW", postcode: "",
  mode: "sale", type: "house", priceCents: 0,
  beds: 3, baths: 2, parking: 1,
  title: "", description: "", features: [], photos: [],
};

export function Wizard() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<Form>(empty);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function update<K extends keyof Form>(k: K, v: Form[K]) { setForm((f) => ({ ...f, [k]: v })); }

  async function submit() {
    setSubmitting(true);
    setError(null);
    try {
      const r = await fetch("/api/listings", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!r.ok) throw new Error("Could not create listing");
      const { id } = await r.json();
      const ck = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ type: "listing", listingId: id }),
      });
      if (!ck.ok) throw new Error("Could not start checkout");
      const { url } = await ck.json();
      window.location.href = url;
    } catch (e) {
      setError((e as Error).message);
      setSubmitting(false);
    }
  }

  const canNext = (() => {
    if (step === 0) return form.address && form.suburb && form.postcode;
    if (step === 1) return form.priceCents > 0;
    if (step === 2) return form.title && form.description.length > 30;
    if (step === 3) return form.photos.length >= 1;
    return true;
  })();

  return (
    <div className="card p-6 md:p-8">
      <Stepper step={step} />
      <div className="mt-8 min-h-[320px]">
        {step === 0 && <AddressStep form={form} update={update} />}
        {step === 1 && <DetailsStep form={form} update={update} />}
        {step === 2 && <DescriptionStep form={form} update={update} />}
        {step === 3 && <PhotosStep form={form} update={update} />}
        {step === 4 && <PayStep form={form} />}
      </div>
      {error && <p className="mt-4 text-sm text-red-600">{error}</p>}
      <div className="mt-8 flex justify-between">
        <button
          onClick={() => setStep((s) => Math.max(0, s - 1))}
          disabled={step === 0}
          className="btn-ghost disabled:opacity-30"
        >
          <ArrowLeft className="h-4 w-4" /> Back
        </button>
        {step < STEPS.length - 1 ? (
          <button
            onClick={() => setStep((s) => s + 1)}
            disabled={!canNext}
            className="btn-primary disabled:opacity-50"
          >
            Continue <ArrowRight className="h-4 w-4" />
          </button>
        ) : (
          <button onClick={submit} disabled={submitting} className="btn-primary">
            {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <>Start subscription · $399/mo <ArrowRight className="h-4 w-4" /></>}
          </button>
        )}
      </div>
    </div>
  );
}

function Stepper({ step }: { step: number }) {
  return (
    <div className="flex items-center gap-2">
      {STEPS.map((s, i) => (
        <div key={s} className="flex-1 flex items-center gap-2">
          <div className={cn(
            "h-8 w-8 grid place-items-center rounded-full text-xs font-semibold transition",
            i < step && "bg-accent text-white",
            i === step && "bg-ink text-white",
            i > step && "bg-ink/5 text-ink/40",
          )}>
            {i < step ? <CheckCircle2 className="h-4 w-4" /> : i + 1}
          </div>
          <div className={cn("text-xs hidden sm:block", i <= step ? "text-ink" : "text-ink/40")}>{s}</div>
          {i < STEPS.length - 1 && <div className={cn("flex-1 h-px", i < step ? "bg-accent" : "bg-line")} />}
        </div>
      ))}
    </div>
  );
}

function AddressStep({ form, update }: { form: Form; update: <K extends keyof Form>(k: K, v: Form[K]) => void }) {
  return (
    <div className="space-y-4">
      <div>
        <label className="label">Street address</label>
        <input className="input" value={form.address} onChange={(e) => update("address", e.target.value)} placeholder="12 Elizabeth St" />
      </div>
      <div className="grid grid-cols-3 gap-4">
        <div className="col-span-2">
          <label className="label">Suburb</label>
          <input className="input" value={form.suburb} onChange={(e) => update("suburb", e.target.value)} />
        </div>
        <div>
          <label className="label">Postcode</label>
          <input className="input" value={form.postcode} onChange={(e) => update("postcode", e.target.value)} />
        </div>
      </div>
      <div>
        <label className="label">State</label>
        <select className="input" value={form.state} onChange={(e) => update("state", e.target.value)}>
          {["NSW", "VIC", "QLD", "SA", "WA", "TAS", "ACT", "NT"].map((s) => <option key={s}>{s}</option>)}
        </select>
      </div>
    </div>
  );
}

function DetailsStep({ form, update }: { form: Form; update: <K extends keyof Form>(k: K, v: Form[K]) => void }) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="label">Listing type</label>
          <select className="input" value={form.mode} onChange={(e) => update("mode", e.target.value as Form["mode"])}>
            <option value="sale">For sale</option>
            <option value="rent">For rent</option>
          </select>
        </div>
        <div>
          <label className="label">Property type</label>
          <select className="input" value={form.type} onChange={(e) => update("type", e.target.value)}>
            {["house", "apartment", "townhouse", "land", "rural", "other"].map((t) => <option key={t}>{t}</option>)}
          </select>
        </div>
      </div>
      <div>
        <label className="label">{form.mode === "rent" ? "Weekly rent (AUD)" : "Asking price (AUD)"}</label>
        <input
          type="number"
          className="input"
          value={form.priceCents ? form.priceCents / 100 : ""}
          onChange={(e) => update("priceCents", Math.round(Number(e.target.value) * 100))}
        />
      </div>
      <div className="grid grid-cols-3 gap-4">
        {(["beds", "baths", "parking"] as const).map((k) => (
          <div key={k}>
            <label className="label capitalize">{k}</label>
            <input type="number" min={0} className="input" value={form[k]} onChange={(e) => update(k, Number(e.target.value))} />
          </div>
        ))}
      </div>
      <div className="grid grid-cols-3 gap-4">
        <div>
          <label className="label">Building m²</label>
          <input type="number" className="input" value={form.buildingSqm ?? ""} onChange={(e) => update("buildingSqm", Number(e.target.value))} />
        </div>
        <div>
          <label className="label">Land m²</label>
          <input type="number" className="input" value={form.landSqm ?? ""} onChange={(e) => update("landSqm", Number(e.target.value))} />
        </div>
        <div>
          <label className="label">Year built</label>
          <input type="number" className="input" value={form.yearBuilt ?? ""} onChange={(e) => update("yearBuilt", Number(e.target.value))} />
        </div>
      </div>
    </div>
  );
}

function DescriptionStep({ form, update }: { form: Form; update: <K extends keyof Form>(k: K, v: Form[K]) => void }) {
  function toggle(f: string) {
    update("features", form.features.includes(f) ? form.features.filter((x) => x !== f) : [...form.features, f]);
  }
  return (
    <div className="space-y-4">
      <div>
        <label className="label">Headline</label>
        <input className="input" value={form.title} onChange={(e) => update("title", e.target.value)} placeholder="Sun-drenched 3-bed house with city views" />
      </div>
      <div>
        <label className="label">Description</label>
        <textarea rows={6} className="input" value={form.description} onChange={(e) => update("description", e.target.value)} placeholder="Describe your property in detail (min 30 characters)..." />
        <div className="text-xs text-ink/50 mt-1">{form.description.length} characters</div>
      </div>
      <div>
        <label className="label">Features</label>
        <div className="flex flex-wrap gap-2">
          {FEATURES.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => toggle(f)}
              className={cn(
                "chip cursor-pointer transition",
                form.features.includes(f) ? "bg-accent text-white" : "hover:bg-ink/10",
              )}
            >
              {f}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function PhotosStep({ form, update }: { form: Form; update: <K extends keyof Form>(k: K, v: Form[K]) => void }) {
  const [uploading, setUploading] = useState(false);
  async function onFiles(files: FileList | null) {
    if (!files) return;
    setUploading(true);
    const urls: string[] = [];
    for (const file of Array.from(files).slice(0, 20 - form.photos.length)) {
      const fd = new FormData();
      fd.append("file", file);
      const r = await fetch("/api/upload", { method: "POST", body: fd });
      if (r.ok) {
        const j = await r.json();
        urls.push(j.url);
      }
    }
    update("photos", [...form.photos, ...urls]);
    setUploading(false);
  }
  return (
    <div className="space-y-4">
      <label className="block border-2 border-dashed border-line rounded-2xl p-10 text-center cursor-pointer hover:border-accent transition">
        <input type="file" accept="image/*" multiple className="hidden" onChange={(e) => onFiles(e.target.files)} />
        <Upload className="h-8 w-8 mx-auto text-ink/40" />
        <div className="mt-2 font-medium">{uploading ? "Uploading..." : "Drop photos or click to upload"}</div>
        <div className="text-xs text-ink/50 mt-1">JPEG/PNG, up to 20 photos. The first photo is your hero.</div>
      </label>
      {form.photos.length > 0 && (
        <div className="grid grid-cols-4 gap-2">
          {form.photos.map((p, i) => (
            <div key={p} className="relative aspect-square rounded-xl overflow-hidden bg-ink/5 group">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p} alt="" className="h-full w-full object-cover" />
              <button
                onClick={() => update("photos", form.photos.filter((_, j) => j !== i))}
                className="absolute top-1 right-1 h-6 w-6 grid place-items-center rounded-full bg-white/90 opacity-0 group-hover:opacity-100"
              >
                <X className="h-3 w-3" />
              </button>
              {i === 0 && <span className="absolute bottom-1 left-1 chip bg-white">Hero</span>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function PayStep({ form }: { form: Form }) {
  return (
    <div>
      <div className="card bg-gradient-to-br from-accent/5 to-white p-6">
        <div className="text-sm text-ink/60">You're about to publish</div>
        <div className="font-display text-xl font-semibold mt-1">{form.title || "(untitled)"}</div>
        <div className="text-sm text-ink/60">{form.address}, {form.suburb} {form.state} {form.postcode}</div>
        <div className="mt-4 grid grid-cols-3 gap-3 text-sm">
          <div><div className="text-ink/50 text-xs">Beds</div><div>{form.beds}</div></div>
          <div><div className="text-ink/50 text-xs">Baths</div><div>{form.baths}</div></div>
          <div><div className="text-ink/50 text-xs">Photos</div><div>{form.photos.length}</div></div>
        </div>
      </div>
      <div className="mt-5 card p-6">
        <div className="flex items-baseline justify-between">
          <div>
            <div className="font-medium">Standard listing</div>
            <div className="text-xs text-ink/50">Cancel anytime. Includes the full Be-Your-Own-Agent course and template pack.</div>
          </div>
          <div className="text-right">
            <div className="font-display text-2xl font-semibold">$399</div>
            <div className="text-xs text-ink/50">per month</div>
          </div>
        </div>
        <ul className="mt-4 space-y-1.5 text-sm text-ink/70">
          <li>• Listing stays live until you cancel</li>
          <li>• Direct buyer enquiries to your inbox</li>
          <li>• 9-lesson video masterclass + downloadable templates</li>
          <li>• Marketplace access to vetted photographers, solicitors &amp; stylists</li>
        </ul>
        <div className="mt-4 text-xs text-ink/50">
          Secure payment via Stripe. Listing publishes the moment your subscription starts.
        </div>
      </div>
      <div className="mt-3 text-xs text-ink/60 text-center">
        Want more reach? Upgrade to <span className="font-medium text-ink">Premium ($799/mo)</span> or
        <span className="font-medium text-ink"> Concierge ($1,999/mo)</span> from your dashboard after publishing.
      </div>
    </div>
  );
}
