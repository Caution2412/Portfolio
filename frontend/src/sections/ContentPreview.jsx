import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Instagram } from "lucide-react";
import { Reveal } from "../components/Reveal";
import { SectionTag, Tape, Annotation, Placeholder } from "../components/decor";
import { useCollection, asset } from "../hooks/useContent";

export function ReelCard({ item, large = false, index = 0 }) {
  return (
    <a
      href={item.instagram_url}
      target="_blank"
      rel="noopener noreferrer"
      data-testid={`content-reel-${item.id}`}
      className={`group relative block ${index % 2 === 0 ? "-rotate-1" : "rotate-1"} transition-transform duration-500 hover:rotate-0 hover:-translate-y-1.5`}
    >
      <div className={`card-paper relative overflow-hidden rounded-2xl ${large ? "p-5 sm:p-6" : "p-4"}`}>
        <Tape className={`-top-2.5 ${index % 2 === 0 ? "left-6 -rotate-6" : "right-6 rotate-6"}`} />
        <div className={`relative overflow-hidden rounded-xl ${large ? "aspect-[4/5]" : "aspect-[4/3]"} ${item.thumbnail ? "" : "hatch-aqua flex items-center justify-center"}`}>
          {item.thumbnail ? (
            <img src={asset(item.thumbnail)} alt={`${item.title} — reel cover`} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
          ) : (
            <Instagram size={large ? 44 : 32} className="text-ink/30 transition-all duration-500 group-hover:scale-125 group-hover:text-coral" aria-hidden="true" />
          )}
          <span className="absolute bottom-3 right-3 rounded-full bg-ink px-3 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-paper opacity-0 transition-opacity group-hover:opacity-100">
            Watch on Instagram
          </span>
        </div>
        <div className="mt-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-coral"><Placeholder>{item.category}</Placeholder></p>
          <h3 className={`mt-1.5 font-display font-bold leading-snug ${large ? "text-2xl" : "text-lg"}`}>{item.title}</h3>
          <p className="mt-2 text-sm text-ink/60 leading-relaxed"><Placeholder>{item.description}</Placeholder></p>
        </div>
      </div>
    </a>
  );
}

export default function ContentPreview() {
  const { data, loading } = useCollection("content-items");
  const featured = data.filter((d) => d.featured).slice(0, 3);
  const shown = featured.length ? featured : data.slice(0, 3);
  return (
    <section className="relative bg-paper py-20 lg:py-28" data-testid="content-preview-section">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <SectionTag number="06" label="Content / Creative Work" />
        <div className="mt-8 flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black leading-[0.95]">
              SOME WORK WON'T FIT<br />IN A <span className="marker">SPREADSHEET.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Annotation className="-rotate-2 inline-block">ideas, but make them scrollable.</Annotation>
          </Reveal>
        </div>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {loading && <p className="font-mono text-sm text-ink/50">Loading the gallery…</p>}
          {shown.map((item, i) => (
            <Reveal key={item.id} delay={0.06 * i} className={i === 1 ? "lg:translate-y-8" : ""}>
              <ReelCard item={item} large index={i} />
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-12 text-center">
          <Link to="/content" data-testid="content-preview-view-all" className="dashed-frame inline-flex items-center gap-2 rounded-full px-8 py-3.5 font-mono text-sm uppercase tracking-[0.15em] transition-colors hover:bg-aqualight">
            See the whole gallery <ArrowUpRight size={15} />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
