import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "../components/Reveal";
import { SectionTag, Tape, Annotation } from "../components/decor";
import { useCollection } from "../hooks/useContent";

function WorkCard({ cs, flip, index }) {
  const img = cs.images && cs.images.length ? cs.images[0].url : null;
  const keyMetric = (cs.metrics || [])[0];
  return (
    <Reveal delay={0.05 * index}>
      <Link
        to={`/work/${cs.slug}`}
        data-testid={`case-study-card-${cs.slug}`}
        className={`group relative block ${index % 2 === 0 ? "lg:-rotate-1" : "lg:rotate-1"} transition-transform duration-500 hover:rotate-0`}
      >
        <article className="card-paper relative overflow-hidden rounded-3xl">
          <Tape className={`-top-3 z-20 ${flip ? "right-10 rotate-6" : "left-10 -rotate-6"}`} color="rgba(242,145,145,0.55)" />
          <div className={`grid ${flip ? "lg:grid-cols-[1.1fr_1fr]" : "lg:grid-cols-[1fr_1.1fr]"}`}>
            <div className={`relative ${flip ? "lg:order-2" : ""} ${img ? "" : "hatch-aqua"} min-h-[220px] lg:min-h-[320px] overflow-hidden`}>
              {img ? (
                <img
                  src={img}
                  alt={`${cs.title} — project evidence`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              ) : (
                <div className="flex h-full items-center justify-center p-10">
                  <span className="font-mono text-xs uppercase tracking-[0.25em] text-ink/50">Evidence filed internally</span>
                </div>
              )}
              <span className="absolute left-4 top-4 rounded-full bg-ink px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-paper">
                Confidential
              </span>
            </div>
            <div className="relative p-7 sm:p-10">
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-coral">{String(index + 1).padStart(2, "0")} — Case File</p>
              <h3 className="mt-3 font-display text-2xl sm:text-3xl font-black leading-tight">{cs.title}</h3>
              <p className="mt-3 text-sm sm:text-base text-ink/70 leading-relaxed">{cs.summary}</p>
              <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-4 text-sm">
                <div><dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink/45">Industry</dt><dd className="mt-1 font-medium">{cs.industry}</dd></div>
                <div><dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink/45">Project Type</dt><dd className="mt-1 font-medium">{cs.project_type}</dd></div>
                <div><dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink/45">My Role</dt><dd className="mt-1 font-medium">{cs.role}</dd></div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink/45">Key Outcome</dt>
                  <dd className="mt-1 font-medium">
                    {keyMetric ? (<span className="marker-aqua">{keyMetric.before ? `${keyMetric.before} → ` : ""}{keyMetric.after} {keyMetric.label.toLowerCase()}</span>) : cs.year}
                  </dd>
                </div>
              </dl>
              <span className="mt-6 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-ink transition-colors group-hover:text-coral">
                Open the case file <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>
          </div>
        </article>
      </Link>
    </Reveal>
  );
}

export default function SelectedWork({ limit }) {
  const { data, loading } = useCollection("case-studies");
  const items = limit ? data.slice(0, limit) : data;
  return (
    <section className="relative bg-cream/60 py-20 lg:py-28" data-testid="selected-work-section">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <SectionTag number="02" label="Selected Work" />
        <div className="mt-8 flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black leading-[0.95]">
              THE WORK IS<br />THE <span className="marker">PROOF.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Annotation className="-rotate-2 inline-block">good work doesn't happen by accident.</Annotation>
          </Reveal>
        </div>
        <div className="mt-14 space-y-10 lg:space-y-16">
          {loading && <p className="font-mono text-sm text-ink/50">Opening the archive…</p>}
          {items.map((cs, i) => (
            <div key={cs.id} className={i % 2 === 1 ? "lg:pl-[6%]" : "lg:pr-[6%]"}>
              <WorkCard cs={cs} flip={i % 2 === 1} index={i} />
            </div>
          ))}
        </div>
        {limit && data.length > limit && (
          <Reveal className="mt-12 text-center">
            <Link to="/work" data-testid="selected-work-view-all" className="dashed-frame inline-flex items-center gap-2 rounded-full px-8 py-3.5 font-mono text-sm uppercase tracking-[0.15em] transition-colors hover:bg-aqualight">
              Open the full archive <ArrowUpRight size={15} />
            </Link>
          </Reveal>
        )}
      </div>
    </section>
  );
}
