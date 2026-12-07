import React from "react";
import useSEO from "../hooks/useSEO";
import { Reveal } from "../components/Reveal";
import { Annotation } from "../components/decor";
import { TestimonialCard } from "../sections/TestimonialPreview";
import { useCollection, useSettings } from "../hooks/useContent";
import FinalCTA from "../sections/FinalCTA";

export default function Testimonials() {
  useSEO({
    title: "Client Testimonials — Anjali Singh",
    description: "Real client reviews from projects Anjali Singh managed — original screenshots, anonymised for privacy, in the clients' own words.",
    path: "/testimonials",
  });
  const { data, loading } = useCollection("testimonials");
  const s = useSettings();

  return (
    <main className="pt-24 bg-paper" data-testid="testimonials-page">
      <header className="mx-auto max-w-7xl px-4 sm:px-8 pt-12 lg:pt-20">
        <p className="font-mono text-xs sm:text-sm uppercase tracking-[0.3em] text-ink/60">Testimonials</p>
        <Reveal>
          <h1 className="mt-4 font-display text-5xl sm:text-6xl lg:text-7xl font-black leading-[0.95]">
            WORDS FROM THE OTHER SIDE<br className="hidden sm:block" /> OF <span className="marker">THE PROJECT.</span>
          </h1>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="mt-6 max-w-2xl text-base sm:text-lg text-ink/70 leading-relaxed">{s.testimonials_note}</p>
        </Reveal>
        <Reveal delay={0.25}>
          <Annotation className="mt-4 inline-block rotate-1">the nice things people said when i wasn't in the room.</Annotation>
        </Reveal>
      </header>

      <section className="mx-auto max-w-7xl px-4 sm:px-8 py-16">
        {loading && <p className="font-mono text-sm text-ink/50">Unpinning the board…</p>}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-7 [&>*]:mb-7">
          {data.map((t, i) => (
            <Reveal key={t.id} delay={0.04 * (i % 6)} className="break-inside-avoid">
              <TestimonialCard t={t} index={i} />
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-10">
          <p className="text-center font-mono text-xs uppercase tracking-[0.2em] text-ink/40">
            Click any pinned review to inspect the original screenshot
          </p>
        </Reveal>
      </section>
      <FinalCTA />
    </main>
  );
}
