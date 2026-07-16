import { NextResponse } from "next/server";

// Real weather integration using Open-Meteo (no API key required).
// Falls back to a sensible default if the upstream is unreachable, so the
// dashboard never breaks. Coordinates default to Dubai (Zafco HQ) and can be
// overridden with ?lat=&lon=&label=.
export const revalidate = 1800; // cache 30 min

const WMO: Record<number, { label: string; icon: string }> = {
  0: { label: "Clear", icon: "sun" },
  1: { label: "Mainly clear", icon: "sun" },
  2: { label: "Partly cloudy", icon: "cloud-sun" },
  3: { label: "Overcast", icon: "cloud" },
  45: { label: "Fog", icon: "cloud" },
  48: { label: "Rime fog", icon: "cloud" },
  51: { label: "Light drizzle", icon: "cloud-rain" },
  61: { label: "Light rain", icon: "cloud-rain" },
  63: { label: "Rain", icon: "cloud-rain" },
  65: { label: "Heavy rain", icon: "cloud-rain" },
  71: { label: "Snow", icon: "cloud-snow" },
  80: { label: "Rain showers", icon: "cloud-rain" },
  95: { label: "Thunderstorm", icon: "cloud-lightning" },
};

const FALLBACK = {
  location: "Dubai, UAE",
  temp: 38,
  high: 41,
  low: 31,
  condition: "Sunny",
  icon: "sun",
  live: false,
};

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const lat = searchParams.get("lat") ?? "25.2048";
  const lon = searchParams.get("lon") ?? "55.2708";
  const label = searchParams.get("label") ?? "Dubai, UAE";

  try {
    const url =
      `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}` +
      `&current=temperature_2m,weather_code&daily=temperature_2m_max,temperature_2m_min` +
      `&timezone=auto&forecast_days=1`;
    const res = await fetch(url, { next: { revalidate: 1800 } });
    if (!res.ok) throw new Error(`upstream ${res.status}`);
    const data = await res.json();
    const code = data.current?.weather_code ?? 0;
    const meta = WMO[code] ?? { label: "—", icon: "cloud" };
    return NextResponse.json({
      location: label,
      temp: Math.round(data.current?.temperature_2m ?? FALLBACK.temp),
      high: Math.round(data.daily?.temperature_2m_max?.[0] ?? FALLBACK.high),
      low: Math.round(data.daily?.temperature_2m_min?.[0] ?? FALLBACK.low),
      condition: meta.label,
      icon: meta.icon,
      live: true,
    });
  } catch {
    // Graceful fallback — never surface an error to the dashboard.
    return NextResponse.json(FALLBACK);
  }
}
