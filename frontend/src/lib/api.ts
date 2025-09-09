const BASE = (import.meta.env.VITE_API_URL ?? "http://localhost:3004").replace(/\/+$/,"");

/**
 * Fetch helper (robusto para 204/sem corpo)
 */
export async function api<T>(path: string, init: RequestInit = {}): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    headers: { "Content-Type": "application/json", ...(init.headers || {}) },
    ...init,
  });

  if (!res.ok) {
    const msg = await safeText(res);
    throw new Error(`HTTP ${res.status} ${res.statusText} - ${msg || "sem corpo"}`);
  }

  if (res.status === 204) return undefined as unknown as T;

  const txt = await safeText(res);
  if (!txt) return undefined as unknown as T;

  try {
    return JSON.parse(txt) as T;
  } catch {
    return (txt as unknown) as T;
  }
}

async function safeText(res: Response): Promise<string> {
  try { return await res.clone().text(); } catch { return ""; }
}
