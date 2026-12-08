import React from "react";
import { Reveal } from "../components/Reveal";
import { SectionTag, Annotation, Tape } from "../components/decor";
import { FolderKanban, Megaphone, Users, PenLine, Rocket, Search, BarChart3, Palette } from "lucide-react";

const CAPS = [
  { icon: FolderKanban, title: "Project & Campaign Management", d: "Multiple campaigns moving at once, none of them on fire.", tint: "bg-white" },
  { icon: Megaphone, title: "Performance Marketing Strategy", d: "Marketing that can show its work.", tint: "bg-aqualight" },
  { icon: Users, title: "Client Communication & Retention", d: "Client management isn't just communication. It's translation.", tint: "bg-white" },
  { icon: Search, title: "SEO & Organic Growth", d: "Rankings, yes. But mostly: what happens next.", tint: "bg-blush/50" },
  { icon: PenLine, title: "Social Media & Content Direction", d: "Scripting, ideation, campaign messaging.", tint: "bg-white" },
  { icon: BarChart3, title: "Data & Reporting", d: "Numbers have a story. I like finding it.", tint: "bg-aqualight" },
  { icon: Rocket, title: "Campaign Execution", d: "From 'we should' to 'it's live.'", tint: "bg-white" },
  { icon: Palette, title: "Creative Coordination", d: "Somewhere between creative & calendar invites.", tint: "bg-blush/50" },
];

const TOOLS = ["Google Analytics", "Google Search Console", "SEMrush & Ubersuggest", "Microsoft Clarity", "Meta Ads Manager", "Google Ads", "WordPress", "Screaming Frog", "Klaviyo", "Notion", "Slack", "Canva", "Asana", "Google Workspace"];

export default function Capabilities() {
  return (
    <section className="relative bg-cream/60 py-20 lg:py-28" data-testid="capabilities-section">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <SectionTag number="05" label="Capabilities" />
        <div className="mt-8 flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black leading-[0.95]">
              WHAT I<br />ACTUALLY <span className="marker">DO.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Annotation className="rotate-1 inline-block">the things that end up on my to-do list.</Annotation>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CAPS.map((c, i) => (
            <Reveal key={c.title} delay={0.04 * i}>
              <div
                data-testid={`capability-card-${i}`}
                className={`card-paper group relative h-full rounded-2xl p-6 ${c.tint} transition-transform duration-500 hover:-rotate-1 hover:-translate-y-1.5`}
              >
                <c.icon size={26} strokeWidth={1.75} className="text-ink transition-colors group-hover:text-coral" aria-hidden="true" />
                <h3 className="mt-4 font-display text-lg font-bold leading-snug">{c.title}</h3>
                <p className="mt-2 text-sm text-ink/60 leading-relaxed">{c.d}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10">
          <div className="card-paper relative rounded-2xl p-7 sm:p-8">
            <Tape className="-top-3 left-10 -rotate-3" />
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-ink/50">Daily drivers</p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {TOOLS.map((t) => (
                <span key={t} className="rounded-full border border-ink/20 bg-paper px-4 py-1.5 text-sm transition-colors hover:border-coral hover:bg-aqualight">{t}</span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
