"use client";

import * as React from "react";
import { Check, ExternalLink, Loader2, Plug, ShieldCheck } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ProviderStatus {
  id: string;
  name: string;
  category: string;
  icon: string;
  auth: "oauth2" | "api_key" | "none";
  adapter: "live" | "planned";
  docsUrl: string;
  connected: boolean;
  missing: string[];
}

export function IntegrationsPanel() {
  const [data, setData] = React.useState<{
    providers: ProviderStatus[];
    connectedCount: number;
    total: number;
  } | null>(null);
  const [connecting, setConnecting] = React.useState<string | null>(null);

  React.useEffect(() => {
    fetch("/api/integrations")
      .then((r) => r.json())
      .then(setData)
      .catch(() => {});
  }, []);

  const connect = async (p: ProviderStatus) => {
    setConnecting(p.id);
    try {
      const res = await fetch(`/api/integrations/${p.id}/connect`, {
        redirect: "manual",
      });
      if (res.type === "opaqueredirect" || res.status === 0) {
        window.location.href = `/api/integrations/${p.id}/connect`;
        return;
      }
      const body = await res.json().catch(() => null);
      if (body?.hint) alert(`${body.error}\n\n${body.hint}`);
    } finally {
      setConnecting(null);
    }
  };

  if (!data)
    return (
      <div className="flex items-center justify-center gap-2 py-12 text-sm text-muted-foreground">
        <Loader2 className="h-4 w-4 animate-spin" /> Loading connection status…
      </div>
    );

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between rounded-xl border border-border bg-secondary/30 px-4 py-3">
        <div className="flex items-center gap-2 text-sm">
          <ShieldCheck className="h-4 w-4 text-success" />
          <span className="font-medium">{data.connectedCount}</span>
          <span className="text-muted-foreground">
            of {data.total} providers connected
          </span>
        </div>
        <span className="text-xs text-muted-foreground">
          Status is read live from server credentials
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {data.providers.map((p) => (
          <Card key={p.id} className="transition-colors hover:border-primary/30">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary text-lg">
                  {p.icon}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <p className="truncate text-sm font-medium">{p.name}</p>
                    {p.adapter === "live" && (
                      <span className="rounded-full bg-success/15 px-1.5 text-[9px] font-semibold uppercase text-success">
                        live
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {p.category} · {p.auth === "none" ? "no auth" : p.auth.replace("_", " ")}
                  </p>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between">
                {p.connected ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-success/15 px-2 py-0.5 text-[10px] font-medium text-success">
                    <Check className="h-3 w-3" /> Connected
                  </span>
                ) : (
                  <Button
                    variant="outline"
                    size="sm"
                    className="h-7 gap-1.5 text-xs"
                    onClick={() => connect(p)}
                    disabled={connecting === p.id}
                  >
                    {connecting === p.id ? (
                      <Loader2 className="h-3 w-3 animate-spin" />
                    ) : (
                      <Plug className="h-3 w-3" />
                    )}
                    Connect
                  </Button>
                )}
                <a
                  href={p.docsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-muted-foreground hover:text-foreground"
                  title="Docs"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>

              {!p.connected && p.missing.length > 0 && (
                <p className="mt-2 truncate text-[10px] text-muted-foreground" title={p.missing.join(", ")}>
                  Needs: {p.missing.join(", ")}
                </p>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
