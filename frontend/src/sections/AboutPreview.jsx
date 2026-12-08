import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "../components/Reveal";
import { SectionTag, Tape, Annotation } from "../components/decor";
import { useCollection, asset } from "../hooks/useContent";

const COLOR_MAP = {
  aqua: "bg-aqualight",
  coral: "bg-blush/60",
  paper: "bg-white",
};

export function AboutCard({ card, index }) {
  return (
    <div
      data-testid={`about-card-${card.id}`}
      style={{ "--r": `${card.rotation || 0}deg` }}
      className={`card-paper relative h-full rounded-2xl p-6 sm:p-7 rotate-[var(--r)] transition-transform duration-500 hover:rotate-0 hover:-translate-y-1.5 ${COLOR_MAP[card.color] || "bg-white"}`}
    >
      <Tape className={`-top-2.5 ${index % 2 === 0 ? "left-8 -rotate-6" : "right-8 rotate-6"}`} color={card.color === "coral" ? "rgba(204,251,250,0.8)" : "rgba(247,173,173,0.55)"} />
      <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-ink/55">{card.title}</h3>
      <p className="mt-4 font-display text-lg sm:text-xl font-medium leading-relaxed">{card.body}</p>
    </div>
  );
}

export default function AboutPreview() {
  const { data } = useCollection("about-cards");
  const shown = data.slice(0, 3);
  return (
    <section className="relative bg-cream/60 py-20 lg:py-28 overflow-hidden" data-testid="about-preview-section">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <SectionTag number="07" label="The Person Behind The Plan" />
        <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <Reveal>
              <div className="relative inline-block">
                <img
                  src={asset("/api/uploads/profile.jpg")}
                  alt="Anjali Singh"
                  loading="lazy"
                  className="w-44 sm:w-56 rounded-full border-4 border-white shadow-lifted -rotate-3"
                />
                <Annotation className="absolute -right-16 top-2 rotate-6 hidden sm:block">that's me ↷</Annotation>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-8 font-display text-4xl sm:text-5xl font-black leading-[0.95]">
                PART STRATEGY.<br />PART EXECUTION.<br />
                <span className="marker-aqua">PART KEEPING EVERYONE MOVING.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-6 max-w-md text-base sm:text-lg text-ink/70 leading-relaxed">
                I work somewhere between marketing, project management and "who's got this?" — at my best when there's a good idea, a real problem and something to build.
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <Link to="/about" data-testid="about-preview-link" className="mt-7 inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 font-mono text-sm uppercase tracking-[0.15em] text-paper transition-transform duration-300 hover:scale-105 hover:bg-coral hover:text-ink">
                More about me <ArrowUpRight size={15} />
              </Link>
            </Reveal>
          </div>
          <div className="lg:col-span-7 grid gap-5 sm:grid-cols-2">
            {shown.map((card, i) => (
              <Reveal key={card.id} delay={0.08 * i} className={i === 1 ? "sm:translate-y-6" : ""}>
                <AboutCard card={card} index={i} />
              </Reveal>
            ))}
            <Reveal delay={0.24} className={shown.length % 2 === 1 ? "" : "sm:translate-y-6"}>
              <div className="hatch-aqua flex h-full min-h-[140px] items-center justify-center rounded-2xl p-6">
                <p className="font-hand text-2xl text-ink/70 -rotate-2 text-center">more thoughts on the about page →</p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
