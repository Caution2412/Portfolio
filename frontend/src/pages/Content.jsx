import React from "react";
import useSEO from "../hooks/useSEO";
import { Reveal } from "../components/Reveal";
import { Annotation } from "../components/decor";
import { ReelCard } from "../sections/ContentPreview";
import { useCollection } from "../hooks/useContent";
import FinalCTA from "../sections/FinalCTA";

export default function Content() {
  useSEO({
    title: "Content & Creative Work — Anjali Singh",
    description: "Instagram reels and creative content by Anjali Singh — where marketing strategy becomes something people can actually see and scroll.",
    path: "/content",
  });
  const { data, loading } = useCollection("content-items");
  const featured = data.filter((d) => d.featured);
  const rest = data.filter((d) => !d.featured);

  return (
    <main className="pt-24 bg-paper" data-testid="content-page">
      <header className="mx-auto max-w-7xl px-4 sm:px-8 pt-12 lg:pt-20">
        <p className="font-mono text-xs sm:text-sm uppercase tracking-[0.3em] text-ink/60">Content / Creative Work</p>
        <Reveal>
          <h1 className="mt-4 font-display text-5xl sm:text-6xl lg:text-7xl font-black leading-[0.95]">
            THE CREATIVE<br /><span className="text-stroke">SIDE OF THE JOB.</span>
          </h1>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="mt-6 max-w-2xl text-base sm:text-lg text-ink/70 leading-relaxed">
            When the strategy needs to become something people can actually see. A few things I've made along the way — content that had to leave the group chat.
          </p>
        </Reveal>
        <Reveal delay={0.25}>
          <Annotation className="mt-4 inline-block rotate-1">not everything needs a 12-slide deck.</Annotation>
        </Reveal>
      </header>

      <section className="mx-auto max-w-7xl px-4 sm:px-8 py-14">
        {loading && <p className="font-mono text-sm text-ink/50">Loading the gallery…</p>}
        {featured.length > 0 && (
          <>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-coral">Featured</p>
            <div className="mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {featured.map((item, i) => (
                <Reveal key={item.id} delay={0.06 * i} className={i === 1 ? "lg:translate-y-10" : ""}>
                  <ReelCard item={item} large index={i} />
                </Reveal>
              ))}
            </div>
          </>
        )}
        {rest.length > 0 && (
          <>
            <p className="mt-16 font-mono text-xs uppercase tracking-[0.25em] text-ink/50">The rest of the reel wall</p>
            <div className="mt-6 columns-1 sm:columns-2 lg:columns-3 gap-6 [&>*]:mb-6">
              {rest.map((item, i) => (
                <Reveal key={item.id} delay={0.04 * i} className="break-inside-avoid">
                  <ReelCard item={item} index={i} />
                </Reveal>
              ))}
            </div>
          </>
        )}
      </section>
      <FinalCTA />
    </main>
  );
}
