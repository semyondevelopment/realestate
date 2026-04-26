import Link from "next/link";
import { Play, Clock, Lock, Check, GraduationCap, FileText, Download } from "lucide-react";

const lessons = [
  { n: 1, title: "Welcome — why sell privately?", duration: "4:12", free: true },
  { n: 2, title: "Pricing your property like a pro", duration: "11:40", free: true },
  { n: 3, title: "Photography that actually sells", duration: "9:18", free: false },
  { n: 4, title: "Writing a listing that converts", duration: "7:55", free: false },
  { n: 5, title: "Marketing: portals, social, and signs", duration: "12:30", free: false },
  { n: 6, title: "Running open homes & private inspections", duration: "10:05", free: false },
  { n: 7, title: "Handling offers and negotiating", duration: "14:22", free: false },
  { n: 8, title: "Contracts, conveyancing, and settlement", duration: "13:48", free: false },
  { n: 9, title: "Closing the deal — what happens on settlement day", duration: "8:11", free: false },
];

const resources = [
  { name: "Pricing comparable worksheet (XLSX)", icon: FileText },
  { name: "Open-home script (PDF)", icon: FileText },
  { name: "Counter-offer email templates", icon: FileText },
  { name: "Settlement checklist", icon: FileText },
];

export default function LearnPage() {
  return (
    <div>
      {/* Hero with featured video */}
      <section className="container-page py-12">
        <div className="grid lg:grid-cols-[1.2fr_1fr] gap-8 items-center">
          <div>
            <span className="chip bg-accent/10 text-accent-dark"><GraduationCap className="h-3.5 w-3.5" /> Be Your Own Agent · 9-lesson masterclass</span>
            <h1 className="mt-4 font-display text-4xl md:text-5xl font-semibold tracking-tight">
              Sell your home like a top 1% agent — without paying one.
            </h1>
            <p className="mt-4 text-ink/70">
              A practical, 90-minute video course taught by ex-agents and conveyancers. Watch the first two
              lessons free. The rest unlock automatically with any HomeDirect listing plan.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="#lessons" className="btn-primary"><Play className="h-4 w-4" /> Start watching</Link>
              <Link href="/list-your-property" className="btn-outline">List your property — $399/mo</Link>
            </div>
            <div className="mt-6 flex items-center gap-6 text-xs text-ink/60">
              <span className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" /> 1h 32m total</span>
              <span className="flex items-center gap-1.5"><FileText className="h-3.5 w-3.5" /> 8 downloadable templates</span>
              <span className="flex items-center gap-1.5"><Check className="h-3.5 w-3.5 text-accent-dark" /> Updated for 2026</span>
            </div>
          </div>
          <div className="relative aspect-video rounded-2xl overflow-hidden border border-line shadow-card bg-ink">
            <iframe
              src="https://www.youtube.com/embed/dQw4w9WgXcQ?rel=0"
              title="HomeDirect — Be Your Own Agent (Lesson 1)"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 h-full w-full"
            />
          </div>
        </div>
      </section>

      {/* Lessons */}
      <section id="lessons" className="container-page py-12">
        <div className="flex items-end justify-between mb-6">
          <div>
            <h2 className="font-display text-2xl font-semibold">All lessons</h2>
            <p className="text-ink/60 text-sm mt-1">Watch in order, or jump to what you need.</p>
          </div>
        </div>
        <div className="card divide-y divide-line">
          {lessons.map((l) => (
            <div key={l.n} className="flex items-center gap-4 p-4 hover:bg-ink/[0.02] transition">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-ink/5 text-sm font-semibold">
                {l.n.toString().padStart(2, "0")}
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-medium truncate">{l.title}</div>
                <div className="text-xs text-ink/50 mt-0.5 flex items-center gap-2">
                  <Clock className="h-3 w-3" /> {l.duration}
                  {l.free && <span className="chip bg-accent/10 text-accent-dark">Free preview</span>}
                </div>
              </div>
              {l.free ? (
                <button className="btn-outline">
                  <Play className="h-4 w-4" /> Play
                </button>
              ) : (
                <Link href="/list-your-property" className="btn-ghost">
                  <Lock className="h-4 w-4" /> Unlock with listing
                </Link>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Resources */}
      <section className="bg-white border-y border-line py-12">
        <div className="container-page">
          <h2 className="font-display text-2xl font-semibold">Templates &amp; checklists</h2>
          <p className="text-ink/60 text-sm mt-1">Real working documents — included with every listing.</p>
          <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {resources.map((r) => (
              <div key={r.name} className="card p-5 flex items-start gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-accent/10 text-accent-dark">
                  <r.icon className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <div className="font-medium text-sm">{r.name}</div>
                  <button className="mt-2 text-xs text-accent-dark inline-flex items-center gap-1 hover:underline">
                    <Download className="h-3 w-3" /> Download
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container-page py-16">
        <div className="card p-10 bg-gradient-to-br from-accent/10 via-white to-white text-center">
          <h2 className="font-display text-3xl font-semibold">Ready to sell?</h2>
          <p className="mt-2 text-ink/60 max-w-xl mx-auto">
            List your property for $399/month and unlock the full course, all templates, and direct access to vetted pros.
          </p>
          <Link href="/list-your-property" className="btn-primary mt-6">List your property</Link>
        </div>
      </section>
    </div>
  );
}
