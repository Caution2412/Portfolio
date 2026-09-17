import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { useAuth } from "../../context/AuthContext";
import { formatApiErrorDetail } from "../../lib/api";
import { Tape } from "../../components/decor";

export default function AdminLogin() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    try {
      await login(email, password);
      toast.success("Welcome back.");
      navigate("/admin");
    } catch (err) {
      toast.error(formatApiErrorDetail(err.response?.data?.detail));
    } finally {
      setBusy(false);
    }
  };

  const field = "w-full rounded-xl border border-ink/20 bg-white px-4 py-3 text-base focus:border-coral transition-colors";

  return (
    <main className="flex min-h-screen items-center justify-center bg-paper grain px-4" data-testid="admin-login-page">
      <form onSubmit={submit} className="card-paper relative w-full max-w-md -rotate-1 rounded-3xl p-8 sm:p-10">
        <Tape className="-top-3 left-1/2 -translate-x-1/2 -rotate-2" />
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-ink/50">Restricted</p>
        <h1 className="mt-3 font-display text-4xl font-black">THE BACK OFFICE.</h1>
        <p className="mt-2 font-hand text-2xl text-coral -rotate-1">owner's keys only.</p>
        <div className="mt-7 space-y-4">
          <div>
            <label htmlFor="admin-email" className="font-mono text-xs uppercase tracking-[0.2em] text-ink/60">Email</label>
            <input id="admin-email" data-testid="admin-login-email-input" type="email" required className={`${field} mt-2`} value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
          </div>
          <div>
            <label htmlFor="admin-password" className="font-mono text-xs uppercase tracking-[0.2em] text-ink/60">Password</label>
            <input id="admin-password" data-testid="admin-login-password-input" type="password" required className={`${field} mt-2`} value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" />
          </div>
          <button
            type="submit"
            disabled={busy}
            data-testid="admin-login-submit-button"
            className="w-full rounded-full bg-ink px-8 py-3.5 font-mono text-sm uppercase tracking-[0.15em] text-paper transition-colors hover:bg-coral hover:text-ink disabled:opacity-60"
          >
            {busy ? "Unlocking…" : "Unlock"}
          </button>
        </div>
      </form>
    </main>
  );
}
