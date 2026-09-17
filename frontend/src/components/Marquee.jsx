import React from "react";

export default function Marquee({ items, dark = false, className = "" }) {
  const row = items.map((t, i) => (
    <span key={i} className="mx-6 inline-flex items-center gap-6 whitespace-nowrap">
      <span>{t}</span>
      <span aria-hidden="true" className={dark ? "text-aqua" : "text-coral"}>✦</span>
    </span>
  ));
  return (
    <div
      aria-hidden="true"
      className={`marquee-mask overflow-hidden border-y-2 border-dashed py-4 font-mono text-sm sm:text-base uppercase tracking-[0.2em] ${
        dark ? "border-paper/25 bg-coal text-paper" : "border-ink/20 bg-paper text-ink"
      } ${className}`}
    >
      <div className="animate-marquee inline-flex">
        <div className="inline-flex">{row}</div>
        <div className="inline-flex">{row}</div>
      </div>
    </div>
  );
}
