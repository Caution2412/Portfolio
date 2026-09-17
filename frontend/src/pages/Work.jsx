import React from "react";
import { Reveal } from "../components/Reveal";
import { Annotation } from "../components/decor";
import SelectedWork from "../sections/SelectedWork";
import FinalCTA from "../sections/FinalCTA";

export default function Work() {
  return (
    <main className="pt-24" data-testid="work-page">
      <header className="relative mx-auto max-w-7xl px-4 sm:px-8 pt-12 lg:pt-20 pb-4">
        <p className="font-mono text-xs sm:text-sm uppercase tracking-[0.3em] text-ink/60">The Archive</p>
        <Reveal>
          <h1 className="mt-4 font-display text-5xl sm:text-6xl lg:text-7xl font-black leading-[0.95]">
            CASE <span className="text-stroke">FILES.</span>
          </h1>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="mt-6 max-w-2xl text-base sm:text-lg text-ink/70 leading-relaxed">
            Every project here is confidential by default — no client names, no logos, no URLs.
            What you get instead: the industry, the brief, my actual role, and the numbers we can stand behind.
          </p>
        </Reveal>
        <Reveal delay={0.25}>
          <Annotation className="mt-4 inline-block -rotate-2">the brief is only the beginning.</Annotation>
        </Reveal>
      </header>
      <SelectedWork />
      <FinalCTA />
    </main>
  );
}
