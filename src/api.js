// Resolves the backend API base URL cleanly across:
// 1. VITE_API_BASE env var (for separate GitHub/Vercel/Netlify deploys)
// 2. Explicit ?api=... query param or localStorage override
// 3. Vite dev server (:5173) — uses Vite proxy ("") so requests go to /api/*
// 4. Backend-served production build (:8000) — same origin ("")
// 5. Fallback — http://127.0.0.1:8000

const params = new URLSearchParams(window.location.search);
const sameOriginPorts = new Set(["8000", "5173"]);
const defaultBase =
  window.location.protocol.startsWith("http") &&
  sameOriginPorts.has(window.location.port)
    ? ""
    : "http://127.0.0.1:8000";

export const API_BASE = (
  import.meta.env.VITE_API_BASE ||
  params.get("api") ||
  localStorage.getItem("studysphere_api") ||
  defaultBase
).replace(/\/+$/, "");

export const DISPLAY_API_URL = API_BASE || "http://127.0.0.1:8000";

export async function apiRequest(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, options);
  let data = {};
  try {
    data = await response.json();
  } catch {
    // Non-JSON body
  }
  if (!response.ok) {
    throw new Error(data.error || `Request failed (${response.status})`);
  }
  return data;
}
