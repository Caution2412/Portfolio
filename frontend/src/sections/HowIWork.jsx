import React from "react";
import { Reveal } from "../components/Reveal";
import { SectionTag, Annotation, ScribbleArrow } from "../components/decor";

const STEPS = [
  { n: "01", t: "THE BRIEF", d: "Good work starts with listening. Sometimes the best brief is the one you have to ask more questions about." },
  { n: "02", t: "THE STRATEGY", d: "Make it make sense. Then make it work. The plan should survive contact with reality." },
  { n: "03", t: "THE PLAN", d: "Who's doing what by when — made to sound less terrifying. Yes, there is a spreadsheet." },
  { n: "04", t: "THE COORDINATION", d: "Turning moving parts into moving projects. The magic is usually in the follow-up." },
  { n: "05", t: "THE EXECUTION", d: "Less talk. More build. Creative thinking with structured execution." },
  { n: "06", t: "THE LAUNCH", d: "Shipped. And a campaign isn't finished when it launches — that's when the interesting part starts." },
  { n: "07", t: "THE LEARNING", d: "Numbers have a story. Show me what changed, then let's talk about why." },
];

export default function HowIWork() {
  return (
    <section className="relative bg-paper py-20 lg:py-28 overflow-hidden" data-testid="how-i-work-section">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <SectionTag number="04" label="How I Work" />
        <div className="mt-8 flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black leading-[0.95]">
              FROM "WE SHOULD"<br />TO <span className="marker-aqua">"IT'S LIVE."</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Annotation className="-rotate-2 inline-block">i keep the chaos moving in the right direction.</Annotation>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <Reveal key={s.n} delay={0.05 * i} className={i % 2 === 1 ? "lg:translate-y-6" : ""}>
              <div
                data-testid={`how-i-work-step-${s.n}`}
                className={`card-paper group relative h-full rounded-2xl p-6 transition-all duration-500 hover:-translate-y-2 ${
                  i % 3 === 0 ? "lg:-rotate-1" : i % 3 === 1 ? "lg:rotate-1" : ""
                } hover:rotate-0`}
              >
                <div className="flex items-start justify-between">
                  <span className="font-display text-4xl font-black text-coral/80">{s.n}</span>
                  {i < 6 && <ScribbleArrow className="w-8 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />}
                </div>
                <h3 className="mt-4 font-mono text-sm font-semibold uppercase tracking-[0.2em]">{s.t}</h3>
                <p className="mt-3 text-sm text-ink/65 leading-relaxed">{s.d}</p>
              </div>
            </Reveal>
          ))}
          <Reveal delay={0.35} className="lg:translate-y-6">
            <div className="hatch flex h-full min-h-[200px] items-center justify-center rounded-2xl p-6 text-center">
              <p className="font-display text-2xl font-bold italic max-w-[220px]">then we do it again, better.</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
