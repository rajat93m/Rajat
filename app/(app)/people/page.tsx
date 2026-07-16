"use client";

import * as React from "react";
import { Users, Plus, Mail } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/misc";
import { Avatar } from "@/components/ui/avatar";
import { MiniBars } from "@/components/charts";
import { people, workloadData } from "@/lib/data";
import { cn } from "@/lib/utils";

const availabilityStyle = {
  available: { dot: "bg-success", label: "Available" },
  busy: { dot: "bg-amber-500", label: "Busy" },
  focus: { dot: "bg-primary", label: "In focus" },
  off: { dot: "bg-zinc-500", label: "Off" },
} as const;

export default function PeoplePage() {
  return (
    <div className="space-y-5">
      <PageHeader
        title="People"
        description="Team profiles, workload, capacity and performance."
        icon={Users}
        actions={<Button size="sm" className="gap-1.5"><Plus className="h-4 w-4" /> Invite</Button>}
      />

      <Card>
        <CardContent className="p-5">
          <div className="mb-2 flex items-center justify-between">
            <h3 className="font-semibold">Team Workload</h3>
            <span className="text-xs text-muted-foreground">% of capacity utilized</span>
          </div>
          <MiniBars data={workloadData} />
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {people.map((p) => {
          const av = availabilityStyle[p.availability];
          return (
            <Card key={p.id} className="transition-colors hover:border-primary/30">
              <CardContent className="p-5">
                <div className="flex items-start gap-3">
                  <div className="relative">
                    <Avatar name={p.name} size="lg" />
                    <span className={cn("absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full ring-2 ring-card", av.dot)} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold">{p.name}</p>
                    <p className="truncate text-sm text-muted-foreground">{p.role}</p>
                    <span className="mt-1 inline-block rounded-full bg-secondary px-2 py-0.5 text-[10px] text-muted-foreground">
                      {p.department}
                    </span>
                  </div>
                </div>

                <div className="mt-4 space-y-3">
                  <div>
                    <div className="mb-1 flex justify-between text-xs">
                      <span className="text-muted-foreground">Workload</span>
                      <span className={cn(p.workloadPct > 85 && "text-destructive", p.workloadPct > 70 && p.workloadPct <= 85 && "text-amber-400")}>
                        {p.workloadPct}%
                      </span>
                    </div>
                    <Progress
                      value={p.workloadPct}
                      className="h-1.5"
                      indicatorClassName={cn(p.workloadPct > 85 ? "bg-destructive" : p.workloadPct > 70 ? "bg-amber-500" : "bg-primary")}
                    />
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Performance</span>
                    <span className="font-medium text-success">{p.performance}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Availability</span>
                    <span>{av.label}</span>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-1">
                  {p.skills.slice(0, 3).map((s) => (
                    <span key={s} className="rounded-md bg-secondary px-1.5 py-0.5 text-[10px] text-muted-foreground">
                      {s}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
