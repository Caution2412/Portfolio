import React from "react";

export function Tape({ className = "", color = "rgba(204,251,250,0.75)" }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute h-7 w-24 ${className}`}
      style={{
        background: color,
        boxShadow: "0 1px 3px rgba(0,0,0,0.12)",
        clipPath: "polygon(3% 0, 97% 4%, 100% 88%, 95% 100%, 4% 96%, 0 10%)",
        opacity: 0.9,
      }}
    />
  );
}

export function Annotation({ children, className = "", color = "#F29191" }) {
  return (
    <span
      className={`font-hand text-xl sm:text-2xl leading-none select-none ${className}`}
      style={{ color }}
    >
      {children}
    </span>
  );
}

export function SectionTag({ number, label, className = "" }) {
  return (
    <div className={`flex items-center gap-3 font-mono text-xs sm:text-sm tracking-[0.25em] uppercase text-ink/60 ${className}`}>
      {number && <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-ink text-paper text-xs font-semibold">{number}</span>}
      <span>{label}</span>
      <span className="h-px flex-1 bg-ink/20" aria-hidden="true" />
    </div>
  );
}

export function ScribbleArrow({ className = "" }) {
  return (
    <svg viewBox="0 0 90 60" fill="none" className={className} aria-hidden="true">
      <path d="M4 8 C 30 4, 60 14, 76 40" stroke="#F29191" strokeWidth="3" strokeLinecap="round" />
      <path d="M64 38 L 78 44 L 70 28" stroke="#F29191" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ScribbleCircle({ className = "" }) {
  return (
    <svg viewBox="0 0 120 60" fill="none" className={className} aria-hidden="true">
      <path d="M8 32 C 10 10, 104 2, 114 26 C 122 48, 30 62, 10 44 C 2 36, 16 18, 52 12" stroke="#F29191" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export function Placeholder({ children }) {
  const isPlaceholder = typeof children === "string" && children.startsWith("[ADD");
  if (isPlaceholder) {
    return <span className="font-mono text-xs tracking-widest uppercase text-ink/40 border border-dashed border-ink/30 rounded px-2 py-1">{children}</span>;
  }
  return <>{children}</>;
}
