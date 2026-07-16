"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  CalendarClock,
  Sparkles,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  Zap,
  Sun,
  Cloud,
  Pin,
  FileText,
  Activity as ActivityIcon,
  CheckCircle2,
  ChevronRight,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/misc";
import { Avatar, AvatarStack } from "@/components/ui/avatar";
import {
  PriorityFlag,
  HealthBadge,
  ProjectStatusBadge,
} from "@/components/shared/status";
import { AreaTrend } from "@/components/charts";
import { WeatherWidget } from "@/components/dashboard/weather";
import {
  morningBrief,
  businessKpis,
  revenueTrend,
  projects,
  meetings,
  docs,
  files,
  activity,
  personById,
} from "@/lib/data";
import { useWorkspace } from "@/lib/store/workspace-store";
import { cn } from "@/lib/utils";
import type { Task } from "@/lib/types";

const PRIORITY_WEIGHT: Record<string, number> = {
  critical: 0,
  high: 1,
  medium: 2,
  low: 3,
};

const fade = {
  hidden: { opacity: 0, y: 12 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.04, duration: 0.35 },
  }),
};

export default function DashboardPage() {
  const { tasks } = useWorkspace();
  const open = tasks.filter((t) => t.status !== "done" && t.status !== "cancelled");
  // Top priorities: highest-priority open work first, then by due date.
  const dueToday = [...open]
    .sort(
      (a, b) =>
        (PRIORITY_WEIGHT[a.priority] ?? 9) - (PRIORITY_WEIGHT[b.priority] ?? 9) ||
        (a.dueDate ?? "9999").localeCompare(b.dueDate ?? "9999")
    )
    .slice(0, 6);
  const overdue = tasks.filter((t) => t.dueDate === "2026-07-15" && t.status !== "done");
  const waiting = tasks.filter((t) => t.status === "waiting");
  const pinnedProjects = projects.filter((p) => p.pinned);
  const highPriority = projects.filter(
    (p) => (p.priority === "critical" || p.priority === "high") && p.status === "active"
  );
  const todayMeetings = meetings.filter((m) => m.start.startsWith("2026-07-16"));

  return (
    <div className="space-y-5">
      {/* ---- Morning Brief hero ---- */}
      <motion.div
        variants={fade}
        custom={0}
        initial="hidden"
        animate="show"
      >
        <Card className="relative overflow-hidden border-primary/20 bg-gradient-to-br from-primary/[0.08] via-card to-card">
          <div className="bg-grid absolute inset-0 opacity-[0.4]" />
          <CardContent className="relative p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="max-w-2xl">
                <div className="mb-2 flex items-center gap-2">
                  <span className="flex h-6 items-center gap-1.5 rounded-full bg-primary/15 px-2.5 text-xs font-medium text-primary">
                    <Sparkles className="h-3 w-3" /> AI Morning Brief
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {morningBrief.date}
                  </span>
                </div>
                <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">
                  {morningBrief.greeting}
                </h1>
                <div className="mt-3 flex flex-wrap gap-2">
                  {morningBrief.summary.map((s) => (
                    <span
                      key={s.text}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-secondary/70 px-2.5 py-1 text-sm"
                    >
                      <span
                        className={cn(
                          "h-1.5 w-1.5 rounded-full",
                          s.icon === "critical" && "bg-red-500",
                          s.icon === "meeting" && "bg-purple-500",
                          s.icon === "overdue" && "bg-amber-500"
                        )}
                      />
                      <span className="font-medium">{s.text}</span>
                      <span className="text-muted-foreground">· {s.detail}</span>
                    </span>
                  ))}
                </div>

                <div className="mt-4 space-y-1.5">
                  {morningBrief.highlights.map((h) => (
                    <div key={h} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <ChevronRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="w-full max-w-xs shrink-0 rounded-xl border border-border bg-background/50 p-4">
                <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  <Zap className="h-3.5 w-3.5 text-primary" /> Recommended focus
                </p>
                <ol className="space-y-2">
                  {morningBrief.focus.map((f, i) => (
                    <li key={f} className="flex items-start gap-2 text-sm">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/15 text-[11px] font-semibold text-primary">
                        {i + 1}
                      </span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ol>
                <div className="mt-3 flex items-center justify-between border-t border-border pt-3">
                  <span className="text-xs text-muted-foreground">Est. workload</span>
                  <span className="text-sm font-semibold">
                    {morningBrief.estimatedWorkload}
                  </span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* ---- KPI row ---- */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {businessKpis.map((k, i) => (
          <motion.div key={k.label} variants={fade} custom={i + 1} initial="hidden" animate="show">
            <Card className="transition-colors hover:border-primary/30">
              <CardContent className="p-4">
                <p className="text-xs font-medium text-muted-foreground">{k.label}</p>
                <div className="mt-1.5 flex items-end justify-between">
                  <span className="text-2xl font-semibold tracking-tight">{k.value}</span>
                  <span
                    className={cn(
                      "flex items-center gap-0.5 text-xs font-medium",
                      k.positive ? "text-success" : "text-destructive"
                    )}
                  >
                    {k.positive ? (
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    ) : (
                      <ArrowDownRight className="h-3.5 w-3.5" />
                    )}
                    {Math.abs(k.delta)}%
                  </span>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* ---- Main grid ---- */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* Left / center column */}
        <div className="space-y-4 lg:col-span-2">
          {/* Priorities today */}
          <Card>
            <CardHeader className="flex-row items-center justify-between space-y-0 pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <CheckCircle2 className="h-4 w-4 text-primary" /> Today&apos;s Priorities
              </CardTitle>
              <Link href="/my-work" className="text-xs text-primary hover:underline">
                View all
              </Link>
            </CardHeader>
            <CardContent className="space-y-1 pt-0">
              {dueToday.map((t) => (
                <TaskRow key={t.id} task={t} />
              ))}
            </CardContent>
          </Card>

          {/* Overdue + Waiting */}
          <div className="grid gap-4 sm:grid-cols-2">
            <Card className="border-destructive/20">
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 text-sm text-destructive">
                  <AlertTriangle className="h-4 w-4" /> Overdue
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 pt-0">
                {overdue.length ? (
                  overdue.map((t) => (
                    <div key={t.id} className="text-sm">
                      <p className="font-medium">{t.title}</p>
                      <div className="mt-0.5 flex items-center gap-2">
                        <PriorityFlag priority={t.priority} />
                        <span className="text-xs text-muted-foreground">Due yesterday</span>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-muted-foreground">Nothing overdue 🎉</p>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 text-sm">
                  <Clock className="h-4 w-4 text-amber-400" /> Waiting for Others
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 pt-0">
                {waiting.map((t) => (
                  <div key={t.id} className="text-sm">
                    <p className="font-medium">{t.title}</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      Blocked · {t.department}
                    </p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Business health chart */}
          <Card>
            <CardHeader className="flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-base">Business Health · Revenue</CardTitle>
              <span className="text-xs text-muted-foreground">Actual vs target ($M)</span>
            </CardHeader>
            <CardContent className="pt-0">
              <AreaTrend data={revenueTrend} dataKey="revenue" secondKey="target" />
            </CardContent>
          </Card>

          {/* High priority projects */}
          <Card>
            <CardHeader className="flex-row items-center justify-between space-y-0 pb-3">
              <CardTitle className="text-base">High-Priority Projects</CardTitle>
              <Link href="/projects" className="text-xs text-primary hover:underline">
                All projects
              </Link>
            </CardHeader>
            <CardContent className="space-y-3 pt-0">
              {highPriority.map((p) => (
                <Link
                  key={p.id}
                  href={`/projects/${p.id}`}
                  className="block rounded-lg border border-border p-3 transition-colors hover:border-primary/30 hover:bg-secondary/30"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className="h-2.5 w-2.5 rounded-full" style={{ background: p.color }} />
                      <span className="font-medium">{p.name}</span>
                      <ProjectStatusBadge status={p.status} />
                    </div>
                    <HealthBadge health={p.health} />
                  </div>
                  <div className="mt-2.5 flex items-center gap-3">
                    <Progress value={p.progress} className="h-1.5 flex-1" />
                    <span className="text-xs text-muted-foreground">{p.progress}%</span>
                    <AvatarStack
                      names={p.memberIds.map((id) => personById(id).name)}
                      size="xs"
                      max={3}
                    />
                  </div>
                </Link>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Right rail */}
        <div className="space-y-4">
          {/* Weather — live via /api/weather (Open-Meteo) */}
          <WeatherWidget />

          {/* Today's schedule */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <CalendarClock className="h-4 w-4 text-primary" /> Today&apos;s Schedule
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 pt-0">
              {todayMeetings.map((m) => (
                <div key={m.id} className="flex gap-3">
                  <div className="text-right">
                    <p className="text-xs font-semibold">
                      {m.start.slice(11, 16)}
                    </p>
                    <p className="text-[10px] text-muted-foreground">
                      {m.end.slice(11, 16)}
                    </p>
                  </div>
                  <div className="w-0.5 rounded-full bg-primary/40" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{m.title}</p>
                    <p className="text-xs text-muted-foreground">{m.location}</p>
                  </div>
                </div>
              ))}
              <Link
                href="/calendar"
                className="flex items-center justify-center rounded-lg border border-dashed border-border py-2 text-xs text-muted-foreground hover:border-primary/40 hover:text-foreground"
              >
                Open calendar
              </Link>
            </CardContent>
          </Card>

          {/* Pinned */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <Pin className="h-4 w-4 text-primary" /> Pinned
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 pt-0">
              {pinnedProjects.map((p) => (
                <Link
                  key={p.id}
                  href={`/projects/${p.id}`}
                  className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm hover:bg-secondary/50"
                >
                  <span className="h-2 w-2 rounded-full" style={{ background: p.color }} />
                  <span className="truncate">{p.name}</span>
                </Link>
              ))}
              {docs.filter((d) => d.favorite).map((d) => (
                <Link
                  key={d.id}
                  href="/documents"
                  className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm hover:bg-secondary/50"
                >
                  <span>{d.icon}</span>
                  <span className="truncate">{d.title}</span>
                </Link>
              ))}
            </CardContent>
          </Card>

          {/* Recent files */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <FileText className="h-4 w-4 text-primary" /> Recent Files
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 pt-0">
              {files.slice(0, 4).map((f) => (
                <div key={f.id} className="flex items-center gap-2 text-sm">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-secondary text-[10px] font-semibold uppercase text-muted-foreground">
                    {f.type}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-medium">{f.name}</p>
                    <p className="text-[10px] text-muted-foreground">{f.size}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Recent activity */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <ActivityIcon className="h-4 w-4 text-primary" /> Recent Activity
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 pt-0">
              {activity.slice(0, 5).map((a) => {
                const actor = personById(a.actorId);
                return (
                  <div key={a.id} className="flex gap-2.5 text-sm">
                    <Avatar name={actor.name} size="xs" />
                    <p className="text-muted-foreground">
                      <span className="font-medium text-foreground">
                        {actor.name.split(" ")[0]}
                      </span>{" "}
                      {a.verb}{" "}
                      <span className="font-medium text-foreground">{a.target}</span>
                    </p>
                  </div>
                );
              })}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function TaskRow({ task }: { task: Task }) {
  const { toggleDone, openTask } = useWorkspace();
  return (
    <div
      onClick={() => openTask(task.id)}
      className="group flex cursor-pointer items-center gap-3 rounded-lg px-2 py-2 transition-colors hover:bg-secondary/40"
    >
      <button
        onClick={(e) => {
          e.stopPropagation();
          toggleDone(task.id);
        }}
        className={cn(
          "flex h-4 w-4 shrink-0 items-center justify-center rounded-full border-2 transition-colors",
          task.status === "done"
            ? "border-success bg-success text-white"
            : "border-muted-foreground/40 group-hover:border-primary"
        )}
      >
        {task.status === "done" && <CheckCircle2 className="h-2.5 w-2.5" />}
      </button>
      <div className="min-w-0 flex-1">
        <p className={cn("truncate text-sm font-medium", task.status === "done" && "text-muted-foreground line-through")}>
          {task.title}
        </p>
      </div>
      <PriorityFlag priority={task.priority} showLabel={false} />
      {task.aiSuggestion && (
        <span title={task.aiSuggestion}>
          <Sparkles className="h-3.5 w-3.5 text-primary/70" />
        </span>
      )}
    </div>
  );
}
