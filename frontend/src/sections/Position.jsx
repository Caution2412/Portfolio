import React from "react";
import { Reveal } from "../components/Reveal";
import { SectionTag, ScribbleCircle } from "../components/decor";
import { useSettings } from "../hooks/useContent";

export default function Position() {
  const s = useSettings();
  return (
    <section className="relative bg-paper py-20 lg:py-28" data-testid="positioning-section">
      <div className="mx-auto max-w-5xl px-4 sm:px-8">
        <SectionTag number="01" label="The Short Version" />
        <Reveal className="mt-8">
          <p className="relative font-display text-2xl sm:text-4xl lg:text-[2.75rem] font-medium leading-snug">
            <ScribbleCircle className="absolute -top-8 -left-6 w-28 opacity-70" />
            I bridge <em className="text-coral not-italic font-bold">strategy</em> and{" "}
            <em className="text-coral not-italic font-bold">execution</em> — {s.positioning_statement
              ? s.positioning_statement.replace(/^I bridge strategy and execution —\s*/, "")
              : "taking work from 'we should' to 'it's live.'"}
          </p>
        </Reveal>
        <Reveal delay={0.15} className="mt-8 flex flex-wrap gap-3">
          {["IDEA", "STRATEGY", "PLAN", "COORDINATION", "EXECUTION", "LAUNCH", "LEARNING"].map((step, i) => (
            <span key={step} className="inline-flex items-center gap-3">
              <span className="rounded-full border border-ink/25 bg-white px-4 py-1.5 font-mono text-xs uppercase tracking-[0.15em] shadow-paper">{step}</span>
              {i < 6 && <span className="text-coral font-bold" aria-hidden="true">→</span>}
            </span>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
