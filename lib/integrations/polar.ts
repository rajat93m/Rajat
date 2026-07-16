// ---------------------------------------------------------------------------
// Polar Analytics adapter.
//
// Polar exposes account metrics via its API. Because each workspace configures
// its own metrics, this adapter is generic: point it at your Polar report/API
// endpoint and pass the key. Without configuration it fails soft.
//
// Env:
//   POLAR_API_KEY   — Polar API key
//   POLAR_API_URL   — metrics endpoint returning { metrics: [{label,value,delta}] }
// ---------------------------------------------------------------------------

export interface PolarMetric {
  label: string;
  value: string;
  delta?: number;
}

export interface PolarSnapshot {
  connected: boolean;
  metrics: PolarMetric[];
}

export function polarConfigured() {
  return Boolean(process.env.POLAR_API_KEY && process.env.POLAR_API_URL);
}

export async function getPolarSnapshot(): Promise<PolarSnapshot> {
  if (!polarConfigured()) return { connected: false, metrics: [] };
  try {
    const res = await fetch(process.env.POLAR_API_URL!, {
      headers: { Authorization: `Bearer ${process.env.POLAR_API_KEY!}` },
      cache: "no-store",
    });
    if (!res.ok) return { connected: false, metrics: [] };
    const json = await res.json();
    const metrics: PolarMetric[] = Array.isArray(json.metrics) ? json.metrics : [];
    return { connected: true, metrics };
  } catch {
    return { connected: false, metrics: [] };
  }
}
