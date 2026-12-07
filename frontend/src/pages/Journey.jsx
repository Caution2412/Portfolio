import React from "react";
import useSEO from "../hooks/useSEO";
import { Reveal } from "../components/Reveal";
import { Annotation, Tape } from "../components/decor";
import { useCollection } from "../hooks/useContent";
import FinalCTA from "../sections/FinalCTA";

function Entry({ e, index }) {
  const left = index % 2 === 0;
  return (
    <Reveal className={`relative lg:w-[calc(50%-2.5rem)] ${left ? "lg:mr-auto" : "lg:ml-auto"}`}>
      <div
        data-testid={`journey-entry-${e.id}`}
        className={`card-paper relative rounded-2xl p-7 sm:p-8 ${left ? "-rotate-1" : "rotate-1"} transition-transform duration-500 hover:rotate-0`}
      >
        <Tape className={`-top-3 ${left ? "right-8 rotate-6" : "left-8 -rotate-6"}`} color={e.type === "role" ? "rgba(242,145,145,0.5)" : "rgba(177,229,230,0.7)"} />
        {e.annotation && <Annotation className="absolute -top-5 right-4 rotate-3 bg-paper px-1">{e.annotation}</Annotation>}
        <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-coral">{e.type}</p>
        <h3 className="mt-2 font-display text-2xl sm:text-3xl font-black leading-tight">{e.role}</h3>
        <p className="mt-1 font-mono text-xs uppercase tracking-[0.2em] text-ink/55">{e.organisation}{e.dates ? ` · ${e.dates}` : ""}</p>
        {e.description && <p className="mt-4 text-sm sm:text-base text-ink/70 leading-relaxed">{e.description}</p>}
        {(e.achievements || []).length > 0 && (
          <ul className="mt-5 space-y-2 text-sm text-ink/75">
            {e.achievements.map((a, i) => (
              <li key={i} className="flex gap-2.5"><span className="text-coral" aria-hidden="true">✦</span><span>{a}</span></li>
            ))}
          </ul>
        )}
        {(e.skills || []).length > 0 && (
          <div className="mt-5 flex flex-wrap gap-2">
            {e.skills.map((sk) => (
              <span key={sk} className="rounded-full bg-aqualight px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em]">{sk}</span>
            ))}
          </div>
        )}
      </div>
    </Reveal>
  );
}

export default function Journey() {
  useSEO({
    title: "Career Journey — Anjali Singh",
    description: "From AI/ML intern at TCS to Client Servicing Executive, Project Manager and Head of Project Management Team at AdsRole — Anjali Singh's career timeline.",
    path: "/journey",
  });
  const { data, loading } = useCollection("career");
  return (
    <main className="pt-24 bg-paper" data-testid="journey-page">
      <header className="mx-auto max-w-7xl px-4 sm:px-8 pt-12 lg:pt-20">
        <p className="font-mono text-xs sm:text-sm uppercase tracking-[0.3em] text-ink/60">Career / Journey</p>
        <Reveal>
          <h1 className="mt-4 font-display text-5xl sm:text-6xl lg:text-7xl font-black leading-[0.95]">
            THE WORKING<br /><span className="text-stroke">JOURNAL.</span>
          </h1>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="mt-6 max-w-2xl text-base sm:text-lg text-ink/70 leading-relaxed">
            Roles, education and the chapters in between — straight from the resume, no inflation.
          </p>
        </Reveal>
      </header>

      <section className="relative mx-auto max-w-5xl px-4 sm:px-8 py-16 lg:py-24">
        <div aria-hidden="true" className="absolute left-1/2 top-0 bottom-0 hidden w-0.5 -translate-x-1/2 border-l-2 border-dashed border-ink/20 lg:block" />
        <div className="space-y-10 lg:space-y-16">
          {loading && <p className="font-mono text-sm text-ink/50">Reading the journal…</p>}
          {data.map((e, i) => <Entry key={e.id} e={e} index={i} />)}
        </div>
        <Reveal className="mt-16 text-center">
          <Annotation className="inline-block -rotate-2">...and the next chapter is unwritten. maybe it's yours.</Annotation>
        </Reveal>
      </section>
      <FinalCTA />
    </main>
  );
}
