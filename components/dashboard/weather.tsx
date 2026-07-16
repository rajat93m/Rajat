"use client";

import * as React from "react";
import {
  Sun,
  Cloud,
  CloudSun,
  CloudRain,
  CloudSnow,
  CloudLightning,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface Weather {
  location: string;
  temp: number;
  high: number;
  low: number;
  condition: string;
  icon: string;
  live: boolean;
}

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  sun: Sun,
  cloud: Cloud,
  "cloud-sun": CloudSun,
  "cloud-rain": CloudRain,
  "cloud-snow": CloudSnow,
  "cloud-lightning": CloudLightning,
};

export function WeatherWidget() {
  const [w, setW] = React.useState<Weather | null>(null);

  React.useEffect(() => {
    let cancelled = false;
    fetch("/api/weather")
      .then((r) => r.json())
      .then((data) => !cancelled && setW(data))
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  const Icon = w ? (ICONS[w.icon] ?? Sun) : Sun;

  return (
    <Card className="overflow-hidden">
      <CardContent className="flex items-center justify-between p-4">
        <div>
          <div className="flex items-center gap-1.5">
            <p className="text-sm text-muted-foreground">
              {w?.location ?? "Loading…"}
            </p>
            {w?.live && (
              <span
                className="h-1.5 w-1.5 rounded-full bg-success"
                title="Live data · Open-Meteo"
              />
            )}
          </div>
          <p className="text-2xl font-semibold">{w ? `${w.temp}°` : "—"}</p>
          <p className="text-xs text-muted-foreground">
            {w ? `${w.condition} · H:${w.high}° L:${w.low}°` : ""}
          </p>
        </div>
        <Icon
          className={cn(
            "h-12 w-12",
            w?.icon === "sun" ? "text-amber-400" : "text-sky-400"
          )}
        />
      </CardContent>
    </Card>
  );
}
