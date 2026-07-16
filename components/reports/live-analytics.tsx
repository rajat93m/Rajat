"use client";

import * as React from "react";
import { Loader2, ShoppingBag, LineChart, Plug } from "lucide-react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency, cn } from "@/lib/utils";

interface AnalyticsData {
  shopify: {
    connected: boolean;
    shopName?: string;
    currency?: string;
    recentRevenue?: number;
    orderCount?: number;
    orders: { id: string; name: string; total: number; status: string; createdAt: string }[];
  };
  polar: { connected: boolean; metrics: { label: string; value: string; delta?: number }[] };
}

export function LiveAnalytics() {
  const [data, setData] = React.useState<AnalyticsData | null>(null);

  React.useEffect(() => {
    fetch("/api/analytics")
      .then((r) => r.json())
      .then(setData)
      .catch(() => {});
  }, []);

  if (!data)
    return (
      <Card>
        <CardContent className="flex items-center justify-center gap-2 py-8 text-sm text-muted-foreground">
          <Loader2 className="h-4 w-4 animate-spin" /> Checking connected analytics…
        </CardContent>
      </Card>
    );

  const anyConnected = data.shopify.connected || data.polar.connected;

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      {/* Shopify */}
      <Card>
        <CardHeader className="flex-row items-center justify-between space-y-0 pb-3">
          <CardTitle className="flex items-center gap-2 text-base">
            <ShoppingBag className="h-4 w-4 text-emerald-400" /> Shopify
          </CardTitle>
          <StatusPill connected={data.shopify.connected} />
        </CardHeader>
        <CardContent className="pt-0">
          {data.shopify.connected ? (
            <>
              <div className="grid grid-cols-2 gap-3">
                <Metric label="Recent revenue" value={formatCurrency(data.shopify.recentRevenue ?? 0, data.shopify.currency)} />
                <Metric label="Recent orders" value={String(data.shopify.orderCount ?? 0)} />
              </div>
              <div className="mt-3 divide-y divide-border">
                {data.shopify.orders.slice(0, 5).map((o) => (
                  <div key={o.id} className="flex items-center justify-between py-2 text-sm">
                    <span className="font-medium">{o.name}</span>
                    <span className="text-muted-foreground">{o.status}</span>
                    <span className="font-medium">{formatCurrency(o.total, data.shopify.currency)}</span>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <ConnectPrompt
              text="Connect your store to see live orders and sales."
              env="SHOPIFY_SHOP, SHOPIFY_ADMIN_TOKEN"
            />
          )}
        </CardContent>
      </Card>

      {/* Polar */}
      <Card>
        <CardHeader className="flex-row items-center justify-between space-y-0 pb-3">
          <CardTitle className="flex items-center gap-2 text-base">
            <LineChart className="h-4 w-4 text-primary" /> Polar Analytics
          </CardTitle>
          <StatusPill connected={data.polar.connected} />
        </CardHeader>
        <CardContent className="pt-0">
          {data.polar.connected && data.polar.metrics.length ? (
            <div className="grid grid-cols-2 gap-3">
              {data.polar.metrics.map((m) => (
                <Metric key={m.label} label={m.label} value={m.value} delta={m.delta} />
              ))}
            </div>
          ) : (
            <ConnectPrompt
              text="Connect Polar to unify your e-commerce analytics here."
              env="POLAR_API_KEY, POLAR_API_URL"
            />
          )}
        </CardContent>
      </Card>

      {!anyConnected && (
        <p className="text-xs text-muted-foreground lg:col-span-2">
          These panels show live data as soon as the credentials are set (see{" "}
          <Link href="/settings" className="text-primary hover:underline">
            Settings → Integrations
          </Link>
          ). Until then, the charts below use your workspace data.
        </p>
      )}
    </div>
  );
}

function Metric({ label, value, delta }: { label: string; value: string; delta?: number }) {
  return (
    <div className="rounded-lg border border-border p-3">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="mt-1 text-xl font-semibold">{value}</p>
      {typeof delta === "number" && (
        <p className={cn("text-xs", delta >= 0 ? "text-success" : "text-destructive")}>
          {delta >= 0 ? "+" : ""}
          {delta}%
        </p>
      )}
    </div>
  );
}

function StatusPill({ connected }: { connected: boolean }) {
  return connected ? (
    <span className="flex items-center gap-1 rounded-full bg-success/15 px-2 py-0.5 text-[10px] font-medium text-success">
      <span className="h-1.5 w-1.5 rounded-full bg-success" /> Live
    </span>
  ) : (
    <span className="rounded-full bg-secondary px-2 py-0.5 text-[10px] text-muted-foreground">
      Not connected
    </span>
  );
}

function ConnectPrompt({ text, env }: { text: string; env: string }) {
  return (
    <div className="flex flex-col items-start gap-2 py-2">
      <p className="text-sm text-muted-foreground">{text}</p>
      <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
        <Plug className="h-3.5 w-3.5" /> Set{" "}
        <code className="rounded bg-secondary px-1 text-[11px]">{env}</code>
      </p>
    </div>
  );
}
