import React from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import { MaskedLine } from "../components/Reveal";
import { Tape, Annotation } from "../components/decor";
import { useSettings, asset } from "../hooks/useContent";

export default function Hero() {
  const s = useSettings();
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const yPhoto = useTransform(scrollY, [0, 600], [0, reduce ? 0 : -70]);
  const yNote = useTransform(scrollY, [0, 600], [0, reduce ? 0 : 50]);
  const rotPhoto = useTransform(scrollY, [0, 600], [3, reduce ? 3 : 7]);

  return (
    <section className="relative min-h-screen overflow-hidden bg-paper grain pt-24" data-testid="hero-section">
      {/* background shapes */}
      <div aria-hidden="true" className="absolute -top-24 -right-24 h-[420px] w-[420px] rounded-full bg-aqua/60 blur-2xl" />
      <div aria-hidden="true" className="absolute bottom-10 -left-32 h-[380px] w-[380px] rounded-full bg-blush/50 blur-2xl" />
      <div aria-hidden="true" className="hatch absolute top-1/3 left-[8%] h-40 w-64 opacity-40 rotate-6" />

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 lg:grid-cols-12 gap-10 px-4 sm:px-8 pb-24 pt-10 lg:pt-16">
        <div className="lg:col-span-8">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.15, duration: 0.6 }}
            className="font-mono text-xs sm:text-sm uppercase tracking-[0.3em] text-ink/60"
            data-testid="hero-role-line"
          >
            {s.role || "Project / Marketing Manager"} · {s.location || ""}
          </motion.p>

          <h1 className="mt-6 font-display font-black leading-[0.92] tracking-tight text-[clamp(4.2rem,13vw,11rem)]" data-testid="hero-heading">
            <MaskedLine delay={0.25}>ANJALI</MaskedLine>
            <MaskedLine delay={0.4} className="lg:pl-[12%]">
              <span className="relative inline-block">
                SINGH
                <span aria-hidden="true" className="absolute -right-6 sm:-right-10 top-2 h-5 w-5 sm:h-8 sm:w-8 rounded-full bg-coral" />
              </span>
            </MaskedLine>
          </h1>

          <div className="mt-8 max-w-xl">
            <MaskedLine delay={0.6}>
              <p className="font-display text-2xl sm:text-4xl font-bold italic" data-testid="hero-positioning-line">
                <span className="marker">{s.hero_line || "I TURN IDEAS INTO WORK THAT MOVES."}</span>
              </p>
            </MaskedLine>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.85, duration: 0.6 }}
              className="mt-5 text-base sm:text-lg text-ink/70 leading-relaxed"
              data-testid="hero-supporting-text"
            >
              {s.hero_sub || "Project management. Marketing strategy. Content. Campaigns. Clients. Execution."}
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0, duration: 0.6 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Link
              to="/work"
              data-testid="hero-cta-explore-work"
              className="group inline-flex items-center gap-2 rounded-full bg-coral px-7 py-3.5 font-mono text-sm uppercase tracking-[0.15em] text-ink shadow-lifted transition-transform duration-300 hover:scale-105 hover:-rotate-1"
            >
              Explore Work <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              to="/about"
              data-testid="hero-cta-about"
              className="dashed-frame inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-mono text-sm uppercase tracking-[0.15em] transition-colors duration-300 hover:bg-aqualight"
            >
              About Me
            </Link>
            <Link
              to="/contact"
              data-testid="hero-cta-contact"
              className="link-scribble font-mono text-sm uppercase tracking-[0.15em] py-2"
            >
              Contact
            </Link>
          </motion.div>
        </div>

        {/* right column: taped portrait + floating notes */}
        <div className="relative lg:col-span-4 mt-6 lg:mt-0">
          <motion.figure
            style={reduce ? {} : { y: yPhoto, rotate: rotPhoto }}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="card-paper relative mx-auto w-64 sm:w-72 rounded-2xl p-3 pb-12"
            data-testid="hero-portrait-card"
          >
            <Tape className="-top-3 left-1/2 -translate-x-1/2 -rotate-3" />
            <img
              src={asset("/api/uploads/profile.jpg")}
              alt="Portrait of Anjali Singh"
              className="img-clipped aspect-square w-full object-cover"
              loading="eager"
            />
            <figcaption className="absolute bottom-3 left-0 right-0 text-center font-hand text-xl text-ink/70">
              hi, i'm the plan person.
            </figcaption>
          </motion.figure>

          <motion.div
            style={reduce ? {} : { y: yNote }}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.05, duration: 0.5 }}
            className="absolute -left-2 sm:-left-8 top-6 -rotate-6 rounded-lg bg-aqua px-4 py-2 shadow-paper"
            data-testid="hero-note-strategy"
          >
            <span className="font-mono text-[11px] uppercase tracking-[0.2em]">STRATEGY → EXECUTION</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.2, duration: 0.5 }}
            className="absolute -right-1 sm:-right-4 bottom-24 rotate-3 rounded-lg bg-blush px-4 py-2 shadow-paper"
            data-testid="hero-note-spreadsheet"
          >
            <Annotation color="#1A1A1A">yes, there was a spreadsheet.</Annotation>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.35, duration: 0.5 }}
            className="absolute left-2 -bottom-2 rotate-2"
            data-testid="hero-note-building"
          >
            <span className="dashed-frame inline-block rounded-full bg-paper px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em]">CURRENTLY BUILDING</span>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-ink/40"
        aria-hidden="true"
      >
        <ArrowDown className="animate-bounce" size={20} />
      </motion.div>
    </section>
  );
}
