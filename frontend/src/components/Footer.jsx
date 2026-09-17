import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { useSettings } from "../hooks/useContent";

export default function Footer() {
  const s = useSettings();
  const year = new Date().getFullYear();
  return (
    <footer className="relative bg-coal text-paper grain" data-testid="site-footer">
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8 py-16">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="font-display text-4xl sm:text-5xl font-black leading-none">
              ANJALI<br />SINGH <span className="text-coral">✦</span>
            </p>
            <p className="mt-4 font-hand text-2xl text-aqua -rotate-1">{s.footer_note || "FROM 'WE SHOULD' TO 'IT'S LIVE.'"}</p>
          </div>
          <nav className="md:col-span-3" aria-label="Footer">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-paper/50">Navigate</p>
            <ul className="mt-4 space-y-2">
              {[["Work", "/work"], ["Content", "/content"], ["About", "/about"], ["Journey", "/journey"], ["Testimonials", "/testimonials"], ["Contact", "/contact"]].map(([label, to]) => (
                <li key={to}>
                  <Link to={to} data-testid={`footer-link-${label.toLowerCase()}`} className="text-paper/80 hover:text-coral transition-colors">{label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="md:col-span-3">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-paper/50">Say hello</p>
            <div className="mt-4 space-y-2">
              {s.email && (
                <a href={`mailto:${s.email}`} data-testid="footer-email-link" className="inline-flex items-center gap-1 text-paper/80 hover:text-coral transition-colors break-all">
                  {s.email} <ArrowUpRight size={14} />
                </a>
              )}
              {s.phone && <p className="text-paper/80">{s.phone}</p>}
              {s.linkedin && (
                <a href={s.linkedin} target="_blank" rel="noopener noreferrer" data-testid="footer-linkedin-link" className="inline-flex items-center gap-1 text-paper/80 hover:text-coral transition-colors">
                  LinkedIn <ArrowUpRight size={14} />
                </a>
              )}
              {s.instagram && (
                <a href={s.instagram} target="_blank" rel="noopener noreferrer" data-testid="footer-instagram-link" className="inline-flex items-center gap-1 text-paper/80 hover:text-coral transition-colors">
                  Instagram <ArrowUpRight size={14} />
                </a>
              )}
              {s.resume_url && (
                <a href={s.resume_url} target="_blank" rel="noopener noreferrer" data-testid="footer-resume-link" className="inline-flex items-center gap-1 text-paper/80 hover:text-coral transition-colors">
                  Resume <ArrowUpRight size={14} />
                </a>
              )}
            </div>
          </div>
        </div>
        <div className="mt-14 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-t border-dashed border-paper/20 pt-6 font-mono text-xs uppercase tracking-[0.2em] text-paper/40">
          <span>© {year} Anjali Singh</span>
          <span>The work is the proof. The data is the evidence.</span>
        </div>
      </div>
    </footer>
  );
}
