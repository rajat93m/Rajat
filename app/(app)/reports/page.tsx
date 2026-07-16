"use client";

import * as React from "react";
import { BarChart3, Download, Sparkles } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AreaTrend, MiniBars, DonutChart } from "@/components/charts";
import { LiveAnalytics } from "@/components/reports/live-analytics";
import { revenueTrend, workloadData, tasks, projects } from "@/lib/data";

const taskStatusData = [
  { name: "Done", value: tasks.filter((t) => t.status === "done").length + 42, color: "#10b981" },
  { name: "In Progress", value: tasks.filter((t) => t.status === "in_progress").length + 18, color: "#3b82f6" },
  { name: "Waiting", value: tasks.filter((t) => t.status === "waiting").length + 7, color: "#f59e0b" },
  { name: "To Do", value: tasks.filter((t) => t.status === "todo").length + 24, color: "#8b5cf6" },
];

const burndown = [
  { month: "W1", revenue: 120 },
  { month: "W2", revenue: 96 },
  { month: "W3", revenue: 78 },
  { month: "W4", revenue: 61 },
  { month: "W5", revenue: 40 },
  { month: "W6", revenue: 22 },
];

export default function ReportsPage() {
  return (
    <div className="space-y-5">
      <PageHeader
        title="Reports & Analytics"
        description="Performance, productivity and project health at a glance."
        icon={BarChart3}
        actions={
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="gap-1.5"><Sparkles className="h-4 w-4 text-primary" /> AI Report</Button>
            <Button size="sm" className="gap-1.5"><Download className="h-4 w-4" /> Export</Button>
          </div>
        }
      />

      <LiveAnalytics />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          { label: "Tasks Completed", value: "142", sub: "this month" },
          { label: "Overdue", value: "3", sub: "-40% MoM" },
          { label: "Avg. Cycle Time", value: "2.4d", sub: "-0.6d" },
          { label: "On-time Delivery", value: "91%", sub: "+3%" },
        ].map((s) => (
          <Card key={s.label}>
            <CardContent className="p-4">
              <p className="text-xs text-muted-foreground">{s.label}</p>
              <p className="mt-1 text-2xl font-semibold">{s.value}</p>
              <p className="mt-0.5 text-xs text-muted-foreground">{s.sub}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="pb-2"><CardTitle className="text-base">Revenue vs Target ($M)</CardTitle></CardHeader>
          <CardContent><AreaTrend data={revenueTrend} dataKey="revenue" secondKey="target" height={240} /></CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-base">Task Distribution</CardTitle></CardHeader>
          <CardContent>
            <DonutChart data={taskStatusData} height={200} />
            <div className="mt-3 grid grid-cols-2 gap-2">
              {taskStatusData.map((d) => (
                <div key={d.name} className="flex items-center gap-1.5 text-xs">
                  <span className="h-2 w-2 rounded-full" style={{ background: d.color }} />
                  <span className="text-muted-foreground">{d.name}</span>
                  <span className="ml-auto font-medium">{d.value}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-base">Team Workload</CardTitle></CardHeader>
          <CardContent><MiniBars data={workloadData} height={220} /></CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-base">Sprint Burn-down</CardTitle></CardHeader>
          <CardContent><AreaTrend data={burndown} dataKey="revenue" height={220} /></CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="pb-2"><CardTitle className="text-base">Project Health</CardTitle></CardHeader>
        <CardContent className="space-y-3">
          {projects.map((p) => (
            <div key={p.id} className="flex items-center gap-3">
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: p.color }} />
              <span className="w-48 truncate text-sm font-medium">{p.name}</span>
              <div className="h-2 flex-1 overflow-hidden rounded-full bg-secondary">
                <div
                  className="h-full rounded-full"
                  style={{ width: `${p.progress}%`, background: p.color }}
                />
              </div>
              <span className="w-10 text-right text-xs text-muted-foreground">{p.progress}%</span>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
