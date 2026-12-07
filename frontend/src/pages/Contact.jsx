import React, { useState } from "react";
import useSEO from "../hooks/useSEO";
import { toast } from "sonner";
import { Send } from "lucide-react";
import { api, formatApiErrorDetail } from "../lib/api";
import { Reveal } from "../components/Reveal";
import { Annotation, Tape } from "../components/decor";
import { useSettings } from "../hooks/useContent";

const PROJECT_TYPES = ["", "Project management", "Marketing strategy", "SEO / Organic growth", "Content & campaigns", "Something else"];

export default function Contact() {
  useSEO({
    title: "Contact — Anjali Singh",
    description: "Got something interesting in mind? Start a project with Anjali Singh — project management, marketing strategy, SEO and campaign execution.",
    path: "/contact",
  });
  const s = useSettings();
  const [form, setForm] = useState({ name: "", email: "", project_type: "", message: "" });
  const [sending, setSending] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (sending) return;
    setSending(true);
    try {
      await api.post("/contact", form);
      toast.success("Message sent — it landed in Anjali's inbox.");
      setForm({ name: "", email: "", project_type: "", message: "" });
    } catch (err) {
      toast.error(formatApiErrorDetail(err.response?.data?.detail));
    } finally {
      setSending(false);
    }
  };

  const field = "w-full rounded-xl border border-ink/20 bg-white px-4 py-3 text-base placeholder:text-ink/35 focus:border-coral transition-colors";

  return (
    <main className="pt-24 bg-paper min-h-screen" data-testid="contact-page">
      <div className="mx-auto max-w-7xl px-4 sm:px-8 pt-12 lg:pt-20 pb-24">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="font-mono text-xs sm:text-sm uppercase tracking-[0.3em] text-ink/60">Contact</p>
            <Reveal>
              <h1 className="mt-4 font-display text-4xl sm:text-6xl font-black leading-[0.98]" data-testid="contact-headline">
                {s.contact_headline || "GOT SOMETHING INTERESTING IN MIND? LET'S MAKE IT HAPPEN."}
              </h1>
            </Reveal>
            <Reveal delay={0.15}>
              <Annotation className="mt-6 inline-block -rotate-2">i'm listening.</Annotation>
            </Reveal>
            <Reveal delay={0.25}>
              <div className="mt-10 space-y-4">
                {s.email && (
                  <a href={`mailto:${s.email}`} data-testid="contact-email-link" className="card-paper flex items-center justify-between rounded-2xl px-6 py-5 transition-transform duration-300 hover:-rotate-1 hover:-translate-y-1">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-ink/50">Email</p>
                      <p className="mt-1 font-display text-xl font-bold break-all">{s.email}</p>
                    </div>
                    <Send size={20} className="text-coral shrink-0" aria-hidden="true" />
                  </a>
                )}
                {s.phone && <p className="font-mono text-sm text-ink/70">{s.phone}</p>}
                <div className="flex gap-4">
                  {s.linkedin && <a href={s.linkedin} target="_blank" rel="noopener noreferrer" data-testid="contact-linkedin-link" className="dashed-frame rounded-full px-6 py-3 font-mono text-xs uppercase tracking-[0.2em] hover:bg-aqualight transition-colors">LinkedIn</a>}
                  {s.instagram && <a href={s.instagram} target="_blank" rel="noopener noreferrer" data-testid="contact-instagram-link" className="dashed-frame rounded-full px-6 py-3 font-mono text-xs uppercase tracking-[0.2em] hover:bg-aqualight transition-colors">Instagram</a>}
                  {s.resume_url && <a href={s.resume_url} target="_blank" rel="noopener noreferrer" data-testid="contact-resume-link" className="dashed-frame rounded-full px-6 py-3 font-mono text-xs uppercase tracking-[0.2em] hover:bg-aqualight transition-colors">Resume</a>}
                </div>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal delay={0.2}>
              <form onSubmit={submit} className="card-paper relative rotate-1 rounded-3xl p-7 sm:p-10" data-testid="contact-form">
                <Tape className="-top-3 left-1/2 -translate-x-1/2 -rotate-2" color="rgba(242,145,145,0.55)" />
                <p className="font-hand text-2xl text-coral -rotate-1">the brief starts here ↓</p>
                <div className="mt-6 space-y-5">
                  <div>
                    <label htmlFor="contact-name" className="font-mono text-xs uppercase tracking-[0.2em] text-ink/60">Your name</label>
                    <input id="contact-name" data-testid="contact-input-name" required maxLength={200} className={`${field} mt-2`} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Jane Cooper" />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="font-mono text-xs uppercase tracking-[0.2em] text-ink/60">Email</label>
                    <input id="contact-email" data-testid="contact-input-email" type="email" required className={`${field} mt-2`} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="jane@company.com" />
                  </div>
                  <div>
                    <label htmlFor="contact-type" className="font-mono text-xs uppercase tracking-[0.2em] text-ink/60">What's this about?</label>
                    <select id="contact-type" data-testid="contact-input-project-type" className={`${field} mt-2`} value={form.project_type} onChange={(e) => setForm({ ...form, project_type: e.target.value })}>
                      {PROJECT_TYPES.map((p) => <option key={p} value={p}>{p || "Choose one…"}</option>)}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="contact-message" className="font-mono text-xs uppercase tracking-[0.2em] text-ink/60">The idea</label>
                    <textarea id="contact-message" data-testid="contact-input-message" required rows={5} maxLength={5000} className={`${field} mt-2 resize-y`} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Tell me what you're building, what's stuck, or what the numbers should look like…" />
                  </div>
                  <button
                    type="submit"
                    disabled={sending}
                    data-testid="contact-submit-button"
                    className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-coral px-8 py-4 font-mono text-sm uppercase tracking-[0.15em] text-ink shadow-lifted transition-transform duration-300 hover:scale-[1.02] disabled:opacity-60"
                  >
                    {sending ? "Sending…" : "Send it over"} <Send size={16} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </button>
                </div>
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </main>
  );
}
