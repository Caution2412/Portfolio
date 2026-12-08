import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Star } from "lucide-react";
import { Dialog, DialogContent, DialogTrigger } from "../components/ui/dialog";
import { Reveal } from "../components/Reveal";
import { SectionTag, Tape, Annotation } from "../components/decor";
import { useCollection, useSettings, asset } from "../hooks/useContent";

export function TestimonialCard({ t, index }) {
  const [open, setOpen] = useState(false);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button
          data-testid={`testimonial-card-${t.id}`}
          className={`card-paper group relative block w-full rounded-2xl p-4 text-left transition-transform duration-500 hover:-translate-y-1.5 ${
            index % 2 === 0 ? "-rotate-1" : "rotate-1"
          } hover:rotate-0`}
        >
          <Tape className={`-top-2.5 ${index % 2 === 0 ? "left-8 -rotate-6" : "right-8 rotate-6"}`} color="rgba(177,229,230,0.7)" />
          {t.image && (
            <img
              src={asset(t.image)}
              alt={`Original ${t.platform} review screenshot (anonymised)`}
              loading="lazy"
              className="w-full rounded-lg border border-ink/10 object-cover max-h-52 object-top transition-all duration-500 group-hover:max-h-72"
            />
          )}
          <blockquote className="mt-4 font-display text-lg font-medium leading-snug">"{t.quote}"</blockquote>
          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-[0.15em] text-ink/50">
            <span className="inline-flex items-center gap-1 text-coral">
              <Star size={11} fill="currentColor" aria-hidden="true" /> {t.rating}
            </span>
            <span>{t.platform}</span>
            {t.date && <span>{t.date}</span>}
          </div>
          <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.15em] text-ink/40">{t.project_label}</p>
        </button>
      </DialogTrigger>
      <DialogContent className="max-w-4xl bg-paper" data-testid={`testimonial-lightbox-${t.id}`}>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink/50">Original review — identities anonymised</p>
        {t.image && <img src={asset(t.image)} alt={`Original ${t.platform} review (anonymised)`} className="mt-3 w-full rounded-lg border border-ink/10" />}
        <blockquote className="mt-4 font-display text-xl font-medium">"{t.quote}"</blockquote>
        <p className="font-mono text-xs uppercase tracking-[0.15em] text-ink/50">{t.platform}{t.date ? ` · ${t.date}` : ""} · {t.project_label}</p>
      </DialogContent>
    </Dialog>
  );
}

export default function TestimonialPreview() {
  const { data } = useCollection("testimonials");
  const s = useSettings();
  const shown = data.filter((t) => t.image).slice(0, 3);
  return (
    <section className="relative bg-paper py-20 lg:py-28" data-testid="testimonials-preview-section">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <SectionTag number="08" label="What People Say" />
        <div className="mt-8 flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black leading-[0.95]">
              DON'T TAKE<br />MY <span className="marker">WORD FOR IT.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Annotation className="rotate-1 inline-block">other people have receipts too.</Annotation>
          </Reveal>
        </div>
        <Reveal delay={0.15}>
          <p className="mt-5 max-w-2xl text-sm sm:text-base text-ink/60 leading-relaxed">{s.testimonials_note}</p>
        </Reveal>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((t, i) => (
            <Reveal key={t.id} delay={0.07 * i} className={i === 1 ? "lg:translate-y-8" : ""}>
              <TestimonialCard t={t} index={i} />
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-12 text-center">
          <Link to="/testimonials" data-testid="testimonials-preview-view-all" className="dashed-frame inline-flex items-center gap-2 rounded-full px-8 py-3.5 font-mono text-sm uppercase tracking-[0.15em] transition-colors hover:bg-aqualight">
            Read them all <ArrowUpRight size={15} />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
