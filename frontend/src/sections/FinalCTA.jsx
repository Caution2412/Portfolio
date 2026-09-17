import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Reveal } from "../components/Reveal";
import { Annotation, Tape } from "../components/decor";
import { useSettings } from "../hooks/useContent";

export default function FinalCTA() {
  const s = useSettings();
  return (
    <section className="relative bg-paper py-24 lg:py-32 overflow-hidden" data-testid="final-cta-section">
      <div aria-hidden="true" className="absolute top-10 left-[6%] h-52 w-52 rounded-full bg-aqua/70 blur-xl" />
      <div aria-hidden="true" className="absolute bottom-8 right-[8%] h-64 w-64 rounded-full bg-blush/60 blur-xl" />
      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-8 text-center">
        <Reveal>
          <div className="card-paper relative inline-block rounded-3xl px-6 py-10 sm:px-14 sm:py-14 -rotate-1">
            <Tape className="-top-3 left-1/2 -translate-x-1/2 -rotate-2" color="rgba(242,145,145,0.55)" />
            <Annotation className="absolute -top-8 -right-4 rotate-6 hidden sm:block">something to build?</Annotation>
            <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-black leading-[1.02]" data-testid="final-cta-headline">
              {(s.contact_headline || "GOT SOMETHING INTERESTING IN MIND? LET'S MAKE IT HAPPEN.").split("?").map((part, i, arr) => (
                <span key={i} className="block">
                  {part}{i < arr.length - 1 ? "?" : ""}
                </span>
              ))}
            </h2>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/contact"
                data-testid="final-cta-contact-button"
                className="group inline-flex items-center gap-2 rounded-full bg-coral px-8 py-4 font-mono text-sm uppercase tracking-[0.15em] text-ink shadow-lifted transition-transform duration-300 hover:scale-105 hover:-rotate-1"
              >
                Start a conversation <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </Link>
              {s.email && (
                <a href={`mailto:${s.email}`} data-testid="final-cta-email-link" className="link-scribble font-mono text-sm uppercase tracking-[0.15em] py-2 break-all">
                  {s.email}
                </a>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
