import React, { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { Reveal } from "../components/Reveal";
import { SectionTag, Tape, Annotation } from "../components/decor";
import { useCollection } from "../hooks/useContent";

function AnimatedNumber({ value }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const match = String(value).match(/^([+]?)([\d.,]+)(.*)$/);
    if (!inView || reduce || !match) { setDisplay(value); return; }
    const target = parseFloat(match[2].replace(/,/g, ""));
    if (isNaN(target)) { setDisplay(value); return; }
    const hasComma = match[2].includes(",");
    const decimals = (match[2].split(".")[1] || "").length;
    const start = performance.now();
    const dur = 1400;
    let raf;
    const tick = (now) => {
      const p = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      const v = target * eased;
      let txt = decimals ? v.toFixed(decimals) : String(Math.round(v));
      if (hasComma) txt = Number(txt).toLocaleString("en-US", { minimumFractionDigits: decimals });
      setDisplay(`${match[1]}${txt}${match[3]}`);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduce, value]);

  return <span ref={ref}>{display}</span>;
}

const PICKS = [
  { caseId: "ecommerce-seo-campaign", label: "Total Users" },
  { caseId: "ecommerce-seo-campaign", label: "Bounce Rate" },
  { caseId: "ecommerce-seo-campaign", label: "Keywords on Google Page 1" },
  { caseId: "local-services-seo", label: "Organic Sessions" },
];

export default function Receipts() {
  const { data: cases } = useCollection("case-studies");

  const receipts = PICKS.map((p) => {
    const cs = cases.find((c) => c.id === p.caseId);
    const m = cs && (cs.metrics || []).find((x) => x.label === p.label);
    return m ? { ...m, source: cs.title } : null;
  }).filter(Boolean);

  const revenue = { before: "", after: "$30,000+", label: "Additional revenue via consultative upselling", context: "Over one year · resume-verified", source: "Client strategy" };

  return (
    <section className="relative bg-coal py-20 lg:py-28 text-paper grain" data-testid="receipts-section">
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8">
        <div className="flex items-center gap-3 font-mono text-xs sm:text-sm tracking-[0.25em] uppercase text-paper/50">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-coral text-ink text-xs font-semibold">03</span>
          <span>Impact / Data</span>
          <span className="h-px flex-1 bg-paper/20" aria-hidden="true" />
        </div>
        <div className="mt-8 flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black">
              THE <span className="text-coral">RECEIPTS.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Annotation className="rotate-1 inline-block" color="#B1E5E6">less 'trust me.' more 'here's the data.'</Annotation>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {receipts.map((r, i) => (
            <Reveal key={r.label + i} delay={0.06 * i} className={i % 3 === 1 ? "lg:translate-y-8" : ""}>
              <div
                data-testid={`receipt-card-${i}`}
                className={`relative rounded-2xl p-7 transition-transform duration-500 hover:-rotate-1 hover:scale-[1.02] ${
                  i % 2 === 0 ? "bg-paper text-ink" : "bg-aqualight text-ink"
                } shadow-paper`}
              >
                <Tape className="-top-3 left-6 -rotate-6" color="rgba(242,145,145,0.5)" />
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink/50">{r.source}</p>
                <p className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-black leading-none tracking-tight">
                  {r.before && <span className="text-ink/35 text-2xl sm:text-3xl align-middle">{r.before} → </span>}
                  <AnimatedNumber value={r.after} />
                </p>
                <p className="mt-3 font-mono text-xs uppercase tracking-[0.2em]">{r.label}</p>
                <p className="mt-2 text-xs text-ink/55 leading-relaxed">{r.context}</p>
              </div>
            </Reveal>
          ))}
          <Reveal delay={0.24} className="lg:translate-y-8">
            <div data-testid="receipt-card-revenue" className="relative rounded-2xl bg-coral p-7 text-ink shadow-lifted transition-transform duration-500 hover:rotate-1 hover:scale-[1.02]">
              <Tape className="-top-3 right-6 rotate-6" color="rgba(250,248,245,0.7)" />
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink/60">{revenue.source}</p>
              <p className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-black leading-none tracking-tight">
                <AnimatedNumber value={revenue.after} />
              </p>
              <p className="mt-3 font-mono text-xs uppercase tracking-[0.2em]">{revenue.label}</p>
              <p className="mt-2 text-xs text-ink/60 leading-relaxed">{revenue.context}</p>
            </div>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="dashed-frame flex h-full min-h-[180px] flex-col items-start justify-center rounded-2xl border-paper/30 p-7">
              <p className="font-hand text-2xl text-aqua -rotate-1">before. after. what changed?</p>
              <p className="mt-3 text-sm text-paper/60 leading-relaxed">
                Every number above comes straight from campaign reports and GA4 — full context lives inside each case file.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
