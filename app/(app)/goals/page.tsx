"use client";

import * as React from "react";
import { Target, Plus, Sparkles, Link2 } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/misc";
import { Avatar } from "@/components/ui/avatar";
import { goals, personById, projectById } from "@/lib/data";
import { cn } from "@/lib/utils";

const typeStyle = {
  company: "bg-primary/15 text-primary",
  department: "bg-blue-500/15 text-blue-400",
  personal: "bg-emerald-500/15 text-emerald-400",
};

export default function GoalsPage() {
  return (
    <div className="space-y-5">
      <PageHeader
        title="Goals & OKRs"
        description="Company, department and personal objectives — with AI progress analysis."
        icon={Target}
        actions={<Button size="sm" className="gap-1.5"><Plus className="h-4 w-4" /> New Goal</Button>}
      />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {goals.map((g) => {
          const owner = personById(g.ownerId);
          return (
            <Card key={g.id}>
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="mb-1.5 flex items-center gap-2">
                      <span className={cn("rounded-full px-2 py-0.5 text-[10px] font-medium capitalize", typeStyle[g.type])}>
                        {g.type}
                      </span>
                      <span className="text-xs text-muted-foreground">{g.timeframe}</span>
                    </div>
                    <CardTitle className="text-base">{g.title}</CardTitle>
                  </div>
                  <Avatar name={owner.name} size="sm" />
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="mb-1.5 flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">
                      {g.current} <span className="text-xs">of {g.target}</span>
                    </span>
                    <span className="font-semibold">{g.progress}%</span>
                  </div>
                  <Progress
                    value={g.progress}
                    className="h-2"
                    indicatorClassName={cn(
                      g.progress >= 70 ? "bg-success" : g.progress >= 40 ? "bg-amber-500" : "bg-destructive"
                    )}
                  />
                </div>

                {g.linkedProjectIds.length > 0 && (
                  <div className="flex flex-wrap items-center gap-1.5">
                    <Link2 className="h-3.5 w-3.5 text-muted-foreground" />
                    {g.linkedProjectIds.map((pid) => {
                      const p = projectById(pid);
                      if (!p) return null;
                      return (
                        <span key={pid} className="flex items-center gap-1.5 rounded-full bg-secondary px-2 py-0.5 text-xs">
                          <span className="h-2 w-2 rounded-full" style={{ background: p.color }} />
                          {p.name}
                        </span>
                      );
                    })}
                  </div>
                )}

                <div className="flex gap-2.5 rounded-lg border border-primary/20 bg-primary/[0.04] p-3">
                  <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                  <p className="text-xs text-muted-foreground">{g.aiAnalysis}</p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
