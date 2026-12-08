import { useEffect, useState } from "react";
import { api } from "../lib/api";

export function asset(path) {
  if (path && path.startsWith("/")) return `${process.env.REACT_APP_BACKEND_URL}${path}`;
  return path;
}

export function useCollection(name) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    let alive = true;
    api.get(`/content/${name}`)
      .then((r) => { if (alive) setData(r.data); })
      .catch(() => {})
      .finally(() => { if (alive) setLoading(false); });
    return () => { alive = false; };
  }, [name]);
  return { data, loading };
}

export function useSettings() {
  const [settings, setSettings] = useState({});
  useEffect(() => {
    api.get("/settings").then((r) => setSettings(r.data)).catch(() => {});
  }, []);
  return settings;
}
