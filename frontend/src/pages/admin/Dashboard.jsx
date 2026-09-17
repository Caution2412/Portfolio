import React, { useCallback, useEffect, useRef, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Plus, Trash2, Save, LogOut, Upload, Eye, EyeOff } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { api, formatApiErrorDetail } from "../../lib/api";
import { SCHEMAS, SETTINGS_FIELDS } from "./schemas";

const fieldCls = "w-full rounded-lg border border-ink/20 bg-white px-3 py-2 text-sm focus:border-coral transition-colors";

function serialize(type, value) {
  if (type === "lines") return (value || []).join("\n");
  if (type === "json") return JSON.stringify(value ?? [], null, 2);
  return value ?? "";
}

function parse(type, raw) {
  if (type === "lines") return String(raw).split("\n").map((s) => s.trim()).filter(Boolean);
  if (type === "json") return JSON.parse(raw || "[]");
  if (type === "number") return raw === "" ? 0 : Number(raw);
  return raw;
}

function FieldEditor({ def, value, onChange }) {
  const fileRef = useRef(null);
  const [uploading, setUploading] = useState(false);

  const upload = async (file) => {
    if (!file) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const { data } = await api.post("/admin/upload", fd);
      if (def.type === "json") {
        const arr = Array.isArray(value) ? [...value] : [];
        arr.push({ url: data.url, caption: "" });
        onChange(arr);
      } else {
        onChange(data.url);
      }
      toast.success("Image uploaded");
    } catch (e) {
      toast.error(formatApiErrorDetail(e.response?.data?.detail));
    } finally {
      setUploading(false);
    }
  };

  if (def.type === "checkbox") {
    return (
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" data-testid={`field-${def.key}`} checked={!!value} onChange={(e) => onChange(e.target.checked)} className="h-4 w-4 accent-[#F29191]" />
        {def.label}
      </label>
    );
  }
  if (def.type === "select") {
    return (
      <label className="block">
        <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-ink/50">{def.label}</span>
        <select data-testid={`field-${def.key}`} className={`${fieldCls} mt-1`} value={value ?? ""} onChange={(e) => onChange(e.target.value)}>
          {def.options.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
      </label>
    );
  }
  const isArea = def.type === "textarea" || def.type === "lines" || def.type === "json";
  return (
    <label className="block">
      <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-ink/50">{def.label}</span>
      {isArea ? (
        <textarea
          data-testid={`field-${def.key}`}
          className={`${fieldCls} mt-1 ${def.type === "json" ? "font-mono text-xs" : ""}`}
          rows={def.type === "json" ? 6 : def.type === "lines" ? 5 : 3}
          value={serialize(def.type, value)}
          onChange={(e) => onChange(def.type === "textarea" ? e.target.value : e.target.value, true)}
          onBlur={(e) => {
            try { onChange(parse(def.type, e.target.value)); } catch { toast.error(`"${def.label}" isn't valid — check the format.`); }
          }}
        />
      ) : (
        <input
          data-testid={`field-${def.key}`}
          className={`${fieldCls} mt-1`}
          type={def.type === "number" ? "number" : "text"}
          value={serialize(def.type, value)}
          onChange={(e) => onChange(parse(def.type, e.target.value))}
        />
      )}
      {def.upload && (
        <>
          <button type="button" data-testid={`upload-${def.key}`} onClick={() => fileRef.current?.click()} disabled={uploading}
            className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-dashed border-ink/30 px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.15em] hover:bg-aqualight transition-colors disabled:opacity-50">
            <Upload size={12} /> {uploading ? "Uploading…" : "Upload image"}
          </button>
          <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={(e) => upload(e.target.files?.[0])} />
        </>
      )}
    </label>
  );
}

function CollectionEditor({ collection, schema }) {
  const [items, setItems] = useState([]);
  const [current, setCurrent] = useState(null);
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);

  const load = useCallback(() => {
    api.get(`/admin/${collection}`).then((r) => setItems(r.data)).catch((e) => toast.error(formatApiErrorDetail(e.response?.data?.detail)));
  }, [collection]);

  useEffect(() => { setCurrent(null); setDirty(false); load(); }, [load]);

  const setField = (key, value, raw = false) => {
    setCurrent((c) => ({ ...c, [key]: value }));
    if (!raw) setDirty(true); else setDirty(true);
  };

  const save = async () => {
    setSaving(true);
    try {
      const exists = items.some((i) => i.id === current.id);
      const { data } = exists
        ? await api.put(`/admin/${collection}/${current.id}`, current)
        : await api.post(`/admin/${collection}`, current);
      toast.success("Saved");
      setCurrent(data);
      setDirty(false);
      load();
    } catch (e) {
      toast.error(formatApiErrorDetail(e.response?.data?.detail));
    } finally {
      setSaving(false);
    }
  };

  const remove = async () => {
    if (!window.confirm("Delete this item permanently?")) return;
    try {
      await api.delete(`/admin/${collection}/${current.id}`);
      toast.success("Deleted");
      setCurrent(null);
      load();
    } catch (e) {
      toast.error(formatApiErrorDetail(e.response?.data?.detail));
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
      <div className="card-paper rounded-2xl p-4 h-fit">
        <button
          data-testid={`new-${collection}`}
          onClick={() => { setCurrent({ visible: true, order: items.length + 1 }); setDirty(true); }}
          className="mb-3 inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-4 py-2.5 font-mono text-xs uppercase tracking-[0.15em] text-paper hover:bg-coral hover:text-ink transition-colors"
        >
          <Plus size={14} /> New
        </button>
        <ul className="max-h-[60vh] space-y-1 overflow-y-auto">
          {items.map((i) => (
            <li key={i.id}>
              <button
                data-testid={`item-${i.id}`}
                onClick={() => { setCurrent(JSON.parse(JSON.stringify(i))); setDirty(false); }}
                className={`flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-sm transition-colors ${current?.id === i.id ? "bg-aqualight" : "hover:bg-cream"}`}
              >
                <span className="truncate">{i[schema.titleField] || i.id}</span>
                {i.visible === false ? <EyeOff size={13} className="shrink-0 text-ink/35" /> : <Eye size={13} className="shrink-0 text-ink/35" />}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="card-paper rounded-2xl p-6">
        {!current ? (
          <p className="py-16 text-center font-mono text-xs uppercase tracking-[0.2em] text-ink/40">Select an item or create a new one</p>
        ) : (
          <>
            <div className="grid gap-4 sm:grid-cols-2">
              {schema.fields.map((f) => (
                <div key={f.key} className={f.type === "textarea" || f.type === "lines" || f.type === "json" ? "sm:col-span-2" : ""}>
                  <FieldEditor def={f} value={current[f.key]} onChange={(v, raw) => setField(f.key, v, raw)} />
                </div>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <button data-testid="editor-save-button" onClick={save} disabled={saving || !dirty}
                className="inline-flex items-center gap-2 rounded-full bg-coral px-6 py-2.5 font-mono text-xs uppercase tracking-[0.15em] text-ink shadow-lifted transition-transform hover:scale-105 disabled:opacity-50 disabled:hover:scale-100">
                <Save size={14} /> {saving ? "Saving…" : "Save"}
              </button>
              {current.id && (
                <button data-testid="editor-delete-button" onClick={remove}
                  className="inline-flex items-center gap-2 rounded-full border border-ink/25 px-6 py-2.5 font-mono text-xs uppercase tracking-[0.15em] hover:bg-red-50 hover:border-red-300 hover:text-red-700 transition-colors">
                  <Trash2 size={14} /> Delete
                </button>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function SettingsEditor() {
  const [settings, setSettings] = useState(null);
  const [saving, setSaving] = useState(false);
  useEffect(() => { api.get("/settings").then((r) => setSettings(r.data)).catch(() => {}); }, []);
  if (!settings) return <p className="font-mono text-xs text-ink/50">Loading…</p>;
  const save = async () => {
    setSaving(true);
    try {
      await api.put("/admin/settings", settings);
      toast.success("Settings saved");
    } catch (e) {
      toast.error(formatApiErrorDetail(e.response?.data?.detail));
    } finally { setSaving(false); }
  };
  return (
    <div className="card-paper rounded-2xl p-6 max-w-3xl">
      <div className="grid gap-4">
        {SETTINGS_FIELDS.map((f) => (
          <FieldEditor key={f.key} def={f} value={settings[f.key]} onChange={(v) => setSettings({ ...settings, [f.key]: v })} />
        ))}
      </div>
      <button data-testid="settings-save-button" onClick={save} disabled={saving}
        className="mt-6 inline-flex items-center gap-2 rounded-full bg-coral px-6 py-2.5 font-mono text-xs uppercase tracking-[0.15em] text-ink shadow-lifted transition-transform hover:scale-105 disabled:opacity-50">
        <Save size={14} /> {saving ? "Saving…" : "Save settings"}
      </button>
    </div>
  );
}

function Messages() {
  const [msgs, setMsgs] = useState([]);
  const load = useCallback(() => { api.get("/admin-messages").then((r) => setMsgs(r.data)).catch(() => {}); }, []);
  useEffect(() => { load(); }, [load]);
  const markRead = async (id) => { await api.put(`/admin-messages/${id}/read`); load(); };
  return (
    <div className="space-y-4" data-testid="admin-messages-list">
      {msgs.length === 0 && <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink/40">No messages yet</p>}
      {msgs.map((m) => (
        <div key={m.id} data-testid={`message-${m.id}`} className={`card-paper rounded-2xl p-5 ${m.read ? "opacity-60" : ""}`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-display text-lg font-bold">{m.name} <span className="font-mono text-xs font-normal text-ink/50">&lt;{m.email}&gt;</span></p>
            <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-ink/45">{m.project_type || "—"} · {new Date(m.created_at).toLocaleString()}</p>
          </div>
          <p className="mt-3 whitespace-pre-wrap text-sm text-ink/75">{m.message}</p>
          {!m.read && (
            <button data-testid={`message-read-${m.id}`} onClick={() => markRead(m.id)} className="mt-3 rounded-full border border-ink/25 px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.15em] hover:bg-aqualight transition-colors">
              Mark read
            </button>
          )}
        </div>
      ))}
    </div>
  );
}

const TABS = [
  { key: "case-studies", label: "Case Studies" },
  { key: "content-items", label: "Content" },
  { key: "testimonials", label: "Testimonials" },
  { key: "career", label: "Career" },
  { key: "about-cards", label: "About Cards" },
  { key: "messages", label: "Messages" },
  { key: "settings", label: "Site Settings" },
];

export default function AdminDashboard() {
  const { user, checking, logout } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState("case-studies");

  if (checking) return <main className="flex min-h-screen items-center justify-center bg-paper font-mono text-sm text-ink/50">Checking the keys…</main>;
  if (!user) return <Navigate to="/admin/login" replace />;

  return (
    <main className="min-h-screen bg-cream/60 pt-8 pb-20" data-testid="admin-dashboard">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-ink/50">The Back Office</p>
            <h1 className="mt-1 font-display text-4xl font-black">CONTENT DESK</h1>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={() => navigate("/")} data-testid="admin-view-site" className="rounded-full border border-ink/25 px-5 py-2 font-mono text-xs uppercase tracking-[0.15em] hover:bg-aqualight transition-colors">
              View site
            </button>
            <button onClick={async () => { await logout(); navigate("/admin/login"); }} data-testid="admin-logout-button"
              className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2 font-mono text-xs uppercase tracking-[0.15em] text-paper hover:bg-coral hover:text-ink transition-colors">
              <LogOut size={13} /> Log out
            </button>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Admin sections">
          {TABS.map((t) => (
            <button
              key={t.key}
              role="tab"
              aria-selected={tab === t.key}
              data-testid={`admin-tab-${t.key}`}
              onClick={() => setTab(t.key)}
              className={`rounded-full px-5 py-2 font-mono text-xs uppercase tracking-[0.15em] transition-colors ${tab === t.key ? "bg-ink text-paper" : "bg-white border border-ink/15 hover:bg-aqualight"}`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="mt-8">
          {tab === "messages" ? <Messages /> : tab === "settings" ? <SettingsEditor /> : (
            <CollectionEditor key={tab} collection={tab} schema={SCHEMAS[tab]} />
          )}
        </div>
      </div>
    </main>
  );
}
