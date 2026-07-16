"use client";

import * as React from "react";
import { Workflow, Plus, Zap, ArrowDown, Play } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { automations as seed } from "@/lib/data";
import { cn } from "@/lib/utils";

export default function AutomationPage() {
  const [items, setItems] = React.useState(seed);
  const toggle = (id: string) =>
    setItems((prev) => prev.map((a) => (a.id === id ? { ...a, enabled: !a.enabled } : a)));

  return (
    <div className="space-y-5">
      <PageHeader
        title="Automation"
        description="Build visual workflows — when this happens, do that."
        icon={Workflow}
        actions={<Button size="sm" className="gap-1.5"><Plus className="h-4 w-4" /> New Workflow</Button>}
      />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {items.map((a) => (
          <Card key={a.id} className={cn("transition-colors", a.enabled ? "border-primary/20" : "opacity-70")}>
            <CardContent className="p-5">
              <div className="mb-4 flex items-start justify-between">
                <div>
                  <p className="font-semibold">{a.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {a.runs.toLocaleString()} runs
                    {a.lastRun && ` · last ${new Date(a.lastRun).toLocaleDateString("en-US", { month: "short", day: "numeric" })}`}
                  </p>
                </div>
                <button
                  onClick={() => toggle(a.id)}
                  className={cn(
                    "relative h-6 w-11 shrink-0 rounded-full transition-colors",
                    a.enabled ? "bg-primary" : "bg-secondary"
                  )}
                >
                  <span
                    className={cn(
                      "absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform",
                      a.enabled ? "left-0.5 translate-x-5" : "left-0.5"
                    )}
                  />
                </button>
              </div>

              {/* Visual flow */}
              <div className="space-y-2">
                <div className="flex items-center gap-2.5 rounded-lg border border-amber-500/30 bg-amber-500/[0.06] p-2.5">
                  <span className="flex h-7 w-7 items-center justify-center rounded-md bg-amber-500/15 text-amber-400">
                    <Zap className="h-3.5 w-3.5" />
                  </span>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-wide text-amber-400">When</p>
                    <p className="text-sm">{a.trigger}</p>
                  </div>
                </div>

                {a.actions.map((action, i) => (
                  <React.Fragment key={i}>
                    <div className="flex justify-center">
                      <ArrowDown className="h-3.5 w-3.5 text-muted-foreground" />
                    </div>
                    <div className="flex items-center gap-2.5 rounded-lg border border-primary/30 bg-primary/[0.05] p-2.5">
                      <span className="flex h-7 w-7 items-center justify-center rounded-md bg-primary/15 text-primary">
                        <Play className="h-3.5 w-3.5" />
                      </span>
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-wide text-primary">Then</p>
                        <p className="text-sm">{action}</p>
                      </div>
                    </div>
                  </React.Fragment>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
