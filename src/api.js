// Resolves the backend API base URL cleanly across:
// 1. VITE_API_BASE env var (for custom deploys)
// 2. Explicit ?api=... query param or localStorage override
// 3. Default deployed Render backend URL

const RENDER_BACKEND_URL = "https://assistant-backend-u5av.onrender.com";

const params = new URLSearchParams(window.location.search);

export const API_BASE = (
  import.meta.env.VITE_API_BASE ||
  params.get("api") ||
  localStorage.getItem("studysphere_api") ||
  RENDER_BACKEND_URL
).replace(/\/+$/, "");

export const DISPLAY_API_URL = API_BASE;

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
