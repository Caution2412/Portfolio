import React from "react";
import useSEO from "../hooks/useSEO";
import { Reveal } from "../components/Reveal";
import { Annotation, Tape } from "../components/decor";
import { AboutCard } from "../sections/AboutPreview";
import { useCollection, useSettings, asset } from "../hooks/useContent";
import FinalCTA from "../sections/FinalCTA";
import Marquee from "../components/Marquee";

export default function About() {
  useSEO({
    title: "About — Anjali Singh",
    description: "How Anjali Singh thinks and works: strategy with a plan attached, marketing that shows its work, and project management without losing the human part.",
    path: "/about",
  });
  const { data: cards, loading } = useCollection("about-cards");
  const s = useSettings();

  return (
    <main className="pt-24 bg-paper" data-testid="about-page">
      <header className="mx-auto max-w-7xl px-4 sm:px-8 pt-12 lg:pt-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="font-mono text-xs sm:text-sm uppercase tracking-[0.3em] text-ink/60">About</p>
            <Reveal>
              <h1 className="mt-4 font-display text-5xl sm:text-6xl lg:text-7xl font-black leading-[0.95]">
                THE PERSON<br />BEHIND <span className="marker">THE PLAN.</span>
              </h1>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="mt-7 max-w-2xl text-base sm:text-lg text-ink/70 leading-relaxed">
                Project management professional working at the intersection of marketing and technology.
                I understand what clients need, translate it into strategy, and make sure it actually ships —
                with a strong pull toward performance marketing, user behaviour and revenue-driven decisions.
              </p>
            </Reveal>
            <Reveal delay={0.25}>
              <Annotation className="mt-5 inline-block -rotate-2">i like figuring out how the pieces fit together.</Annotation>
            </Reveal>
          </div>
          <div className="lg:col-span-4">
            <Reveal delay={0.2}>
              <div className="card-paper relative w-60 rotate-2 rounded-2xl p-3 pb-10">
                <Tape className="-top-3 left-1/2 -translate-x-1/2 rotate-2" />
                <img src={asset("/api/uploads/profile.jpg")} alt="Anjali Singh" className="img-clipped aspect-square w-full object-cover" loading="lazy" />
                <p className="absolute bottom-2.5 left-0 right-0 text-center font-hand text-xl text-ink/70">{s.location || "Noida, India"}</p>
              </div>
            </Reveal>
          </div>
        </div>
      </header>

      <Marquee className="mt-16" items={[
        "I'M AT MY BEST WHEN THERE'S A GOOD IDEA, A REAL PROBLEM AND SOMETHING TO BUILD.",
        "PART STRATEGY. PART EXECUTION.",
        "I DON'T JUST LIKE THE IDEA. I LIKE WHAT HAPPENS AFTER THE IDEA.",
      ]} />

      <section className="mx-auto max-w-7xl px-4 sm:px-8 py-16 lg:py-24">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-ink/50">Notes from the working wall</p>
        <div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {loading && <p className="font-mono text-sm text-ink/50">Pinning notes…</p>}
          {cards.map((card, i) => (
            <Reveal key={card.id} delay={0.06 * i} className={i % 3 === 1 ? "lg:translate-y-8" : ""}>
              <AboutCard card={card} index={i} />
            </Reveal>
          ))}
        </div>
      </section>
      <FinalCTA />
    </main>
  );
}
