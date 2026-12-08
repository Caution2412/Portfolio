import React, { useEffect, useState } from "react";
import useSEO from "../hooks/useSEO";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { api } from "../lib/api";
import { asset } from "../hooks/useContent";
import { Reveal } from "../components/Reveal";
import { Tape, Annotation } from "../components/decor";
import { TestimonialCard } from "../sections/TestimonialPreview";
import FinalCTA from "../sections/FinalCTA";

function Chapter({ number, title, sub, children, tint = "bg-paper" }) {
  return (
    <Reveal>
      <section className={`relative rounded-3xl ${tint} p-7 sm:p-12`}>
        <div className="flex flex-wrap items-baseline gap-x-5 gap-y-2">
          <span className="font-display text-5xl sm:text-7xl font-black text-coral/70">{number}</span>
          <div>
            <h2 className="font-mono text-sm sm:text-base font-semibold uppercase tracking-[0.25em]">{title}</h2>
            {sub && <p className="mt-1 font-hand text-2xl text-coral">{sub}</p>}
          </div>
        </div>
        <div className="mt-7 max-w-3xl text-base sm:text-lg text-ink/75 leading-relaxed">{children}</div>
      </section>
    </Reveal>
  );
}

export default function CaseStudy() {
  const { slug } = useParams();
  const [cs, setCs] = useState(null);
  const [all, setAll] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [notFound, setNotFound] = useState(false);

  useSEO({
    title: cs ? `${cs.title} — Case Study | Anjali Singh` : "Case Study — Anjali Singh",
    description: cs?.summary || "Marketing and SEO case study with verified before-and-after metrics from Anjali Singh's portfolio.",
    path: `/work/${slug}`,
    type: "article",
  });

  useEffect(() => {
    window.scrollTo(0, 0);
    setCs(null);
    setNotFound(false);
    api.get(`/content/case-studies/${slug}`).then((r) => setCs(r.data)).catch(() => setNotFound(true));
    api.get("/content/case-studies").then((r) => setAll(r.data)).catch(() => {});
    api.get("/content/testimonials").then((r) => setTestimonials(r.data)).catch(() => {});
  }, [slug]);

  if (notFound) {
    return (
      <main className="pt-40 pb-32 text-center" data-testid="case-study-not-found">
        <h1 className="font-display text-5xl font-black">FILE NOT FOUND.</h1>
        <Link to="/work" className="mt-6 inline-block link-scribble font-mono text-sm uppercase tracking-[0.15em]">Back to the archive</Link>
      </main>
    );
  }
  if (!cs) return <main className="pt-40 pb-32 text-center font-mono text-sm text-ink/50">Opening the case file…</main>;

  const related = testimonials.filter((t) => (cs.testimonial_ids || []).includes(t.id));
  const idx = all.findIndex((c) => c.slug === slug);
  const next = all[(idx + 1) % all.length];

  return (
    <main className="pt-24 bg-paper" data-testid="case-study-page">
      <div className="mx-auto max-w-6xl px-4 sm:px-8 pt-10">
        <Link to="/work" data-testid="case-study-back-link" className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-ink/60 hover:text-coral transition-colors">
          <ArrowLeft size={14} /> All case files
        </Link>

        <header className="mt-10">
          <Reveal>
            <div className="flex flex-wrap items-center gap-3">
              <span className="dashed-frame rounded-full px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em]">{cs.year}</span>
              {cs.annotation && <Annotation className="rotate-1">{cs.annotation}</Annotation>}
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="mt-6 font-display text-4xl sm:text-6xl lg:text-7xl font-black leading-[0.95]" data-testid="case-study-title">{cs.title}</h1>
          </Reveal>
          <Reveal delay={0.2}>
            <dl className="mt-8 grid grid-cols-2 gap-5 sm:grid-cols-4 border-y-2 border-dashed border-ink/20 py-6 text-sm">
              <div><dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink/45">Industry</dt><dd className="mt-1.5 font-medium">{cs.industry}</dd></div>
              <div><dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink/45">Project Type</dt><dd className="mt-1.5 font-medium">{cs.project_type}</dd></div>
              <div><dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink/45">Duration</dt><dd className="mt-1.5 font-medium">{cs.duration || cs.year}</dd></div>
              <div><dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink/45">My Role</dt><dd className="mt-1.5 font-medium text-coral">{cs.role}</dd></div>
            </dl>
          </Reveal>
          {cs.summary && (
            <Reveal delay={0.3}>
              <p className="mt-8 max-w-3xl font-display text-xl sm:text-2xl font-medium italic leading-relaxed text-ink/80">{cs.summary}</p>
            </Reveal>
          )}
        </header>

        <div className="mt-14 space-y-8 lg:space-y-12 pb-8">
          <div className="lg:mr-[10%]"><Chapter number="01" title="The Context" sub="so, what was actually going on?"><p>{cs.context}</p></Chapter></div>
          <div className="lg:ml-[10%]"><Chapter number="02" title="The Challenge" sub="what needed solving?" tint="bg-aqualight"><p>{cs.challenge}</p></Chapter></div>
          <div className="lg:mr-[14%]"><Chapter number="03" title="The Objective" sub="what were we trying to change?"><p>{cs.objective}</p></Chapter></div>
          <div className="lg:ml-[6%]"><Chapter number="04" title="The Approach" sub="okay. what do we do about it?" tint="bg-blush/40">
            <p>{cs.approach}</p>
            {(cs.work || []).length > 0 && (
              <ul className="mt-5 space-y-2">
                {cs.work.map((w, i) => (
                  <li key={i} className="flex gap-3"><span className="text-coral font-bold" aria-hidden="true">→</span><span>{w}</span></li>
                ))}
              </ul>
            )}
          </Chapter></div>
          <div className="lg:mr-[8%]">
            <Chapter number="05" title="My Contribution" sub="what did i actually own?" tint="bg-white card-paper">
              <p className="font-medium text-ink">{cs.contribution}</p>
            </Chapter>
          </div>

          <Chapter number="06" title="The Results" sub="and then the numbers started talking." tint="bg-coal !text-paper">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {(cs.metrics || []).map((m, i) => (
                <div key={i} data-testid={`case-metric-${i}`} className="rounded-xl bg-paper p-5 text-ink">
                  <p className="font-display text-2xl sm:text-3xl font-black tracking-tight">
                    {m.before && <span className="text-ink/35 text-xl">{m.before} → </span>}{m.after}
                  </p>
                  <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.2em]">{m.label}</p>
                  {m.context && <p className="mt-1.5 text-xs text-ink/55">{m.context}</p>}
                </div>
              ))}
            </div>
            {(cs.results || []).length > 0 && (
              <ul className="mt-8 grid gap-2 sm:grid-cols-2 text-paper/85 text-base">
                {cs.results.map((r, i) => (
                  <li key={i} className="flex gap-3"><span className="text-aqua" aria-hidden="true">✦</span><span>{r}</span></li>
                ))}
              </ul>
            )}
            {cs.attribution_note && (
              <p className="mt-8 border-t border-dashed border-paper/25 pt-4 font-mono text-xs uppercase tracking-[0.15em] text-paper/50">{cs.attribution_note}</p>
            )}
          </Chapter>

          {(cs.images || []).length > 0 && (
            <Reveal>
              <section>
                <p className="font-mono text-xs uppercase tracking-[0.25em] text-ink/50">07 — The Evidence <span className="font-hand normal-case tracking-normal text-lg text-coral ml-2">the receipts, pinned.</span></p>
                <div className="mt-6 grid gap-6 sm:grid-cols-2">
                  {cs.images.map((img, i) => (
                    <figure
                      key={i}
                      data-testid={`case-evidence-${i}`}
                      className={`card-paper relative rounded-2xl p-3 transition-transform duration-500 hover:scale-[1.02] ${i % 2 === 0 ? "-rotate-1 hover:rotate-0" : "rotate-1 hover:rotate-0"}`}
                    >
                      <Tape className={`-top-2.5 ${i % 2 === 0 ? "left-8 -rotate-6" : "right-8 rotate-6"}`} />
                      <img src={asset(img.url)} alt={img.caption || "Project evidence"} loading="lazy" className="w-full rounded-lg border border-ink/10" />
                      {img.caption && <figcaption className="mt-2.5 px-1 font-mono text-[11px] uppercase tracking-[0.12em] text-ink/50">{img.caption}</figcaption>}
                    </figure>
                  ))}
                </div>
              </section>
            </Reveal>
          )}

          {related.length > 0 && (
            <Reveal>
              <section>
                <p className="font-mono text-xs uppercase tracking-[0.25em] text-ink/50">08 — Feedback <span className="font-hand normal-case tracking-normal text-lg text-coral ml-2">but don't just take my word for it.</span></p>
                <div className="mt-6 grid gap-6 sm:grid-cols-2">
                  {related.map((t, i) => <TestimonialCard key={t.id} t={t} index={i} />)}
                </div>
              </section>
            </Reveal>
          )}

          {cs.learnings && (
            <div className="lg:mx-[12%]">
              <Chapter number="09" title="Learnings" sub="so, what did we learn?" tint="bg-aqualight">
                <p className="font-display text-xl font-medium italic">{cs.learnings}</p>
              </Chapter>
            </div>
          )}

          {next && next.slug !== slug && (
            <Reveal>
              <Link
                to={`/work/${next.slug}`}
                data-testid="case-study-next-link"
                className="group flex items-center justify-between rounded-3xl bg-ink p-8 sm:p-10 text-paper transition-colors hover:bg-coral hover:text-ink"
              >
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.25em] opacity-60">Next case file</p>
                  <p className="mt-2 font-display text-2xl sm:text-3xl font-black">{next.title}</p>
                </div>
                <ArrowRight size={28} className="transition-transform group-hover:translate-x-2" />
              </Link>
            </Reveal>
          )}
        </div>
      </div>
      <FinalCTA />
    </main>
  );
}
