"use client";

import * as React from "react";
import { useParams, notFound } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  Sparkles,
  Target,
  Flag,
  AlertTriangle,
  Wallet,
  Users,
  TrendingUp,
  CheckCircle2,
  Circle,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress, Tabs, TabsList, TabsTrigger, TabsContent, Separator } from "@/components/ui/misc";
import { Avatar, AvatarStack } from "@/components/ui/avatar";
import {
  ProjectStatusBadge,
  HealthBadge,
  PriorityFlag,
  TaskStatusBadge,
} from "@/components/shared/status";
import {
  projectById,
  personById,
  meetings as allMeetings,
  docs as allDocs,
} from "@/lib/data";
import { useWorkspace } from "@/lib/store/workspace-store";
import { formatCurrency, cn } from "@/lib/utils";

export default function ProjectDetailPage() {
  const params = useParams();
  const { tasks: allTasks, openTask } = useWorkspace();
  const project = projectById(params.id as string);
  if (!project) return notFound();

  const lead = personById(project.leadId);
  const projectTasks = allTasks.filter((t) => t.projectId === project.id);
  const projectMeetings = allMeetings.filter((m) => m.projectId === project.id);
  const projectDocs = allDocs.filter((d) => d.projectId === project.id);
  const budgetPct = Math.round((project.budgetSpent / project.budget) * 100);

  return (
    <div className="space-y-5">
      {/* Header */}
      <div>
        <Link
          href="/projects"
          className="mb-3 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" /> Projects
        </Link>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <div
              className="mt-1 flex h-11 w-11 items-center justify-center rounded-xl text-lg font-bold text-white"
              style={{ background: project.color }}
            >
              {project.key.slice(0, 2)}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-semibold tracking-tight">{project.name}</h1>
                <ProjectStatusBadge status={project.status} />
              </div>
              <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
                {project.description}
              </p>
              <div className="mt-2 flex items-center gap-4">
                <HealthBadge health={project.health} />
                <PriorityFlag priority={project.priority} />
                <span className="text-xs text-muted-foreground">
                  Lead: {lead.name}
                </span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <AvatarStack names={project.memberIds.map((id) => personById(id).name)} max={5} />
            <Button variant="outline" size="sm">Share</Button>
          </div>
        </div>
      </div>

      {/* AI summary banner */}
      <Card className="border-primary/20 bg-primary/[0.04]">
        <CardContent className="flex gap-3 p-4">
          <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
          <div>
            <p className="mb-0.5 text-xs font-semibold uppercase tracking-wide text-primary">
              AI Project Summary
            </p>
            <p className="text-sm text-muted-foreground">{project.aiSummary}</p>
          </div>
        </CardContent>
      </Card>

      {/* KPI strip */}
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {project.kpis.map((k) => (
          <Card key={k.label}>
            <CardContent className="p-4">
              <p className="text-xs text-muted-foreground">{k.label}</p>
              <p className="mt-1 text-xl font-semibold">{k.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="overview">
        <div className="no-scrollbar overflow-x-auto">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="tasks">Tasks</TabsTrigger>
            <TabsTrigger value="milestones">Milestones</TabsTrigger>
            <TabsTrigger value="risks">Risks</TabsTrigger>
            <TabsTrigger value="budget">Budget</TabsTrigger>
            <TabsTrigger value="meetings">Meetings</TabsTrigger>
            <TabsTrigger value="docs">Documents</TabsTrigger>
          </TabsList>
        </div>

        {/* Overview */}
        <TabsContent value="overview" className="mt-4">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            <div className="space-y-4 lg:col-span-2">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2 text-base">
                    <Target className="h-4 w-4 text-primary" /> Objectives
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 pt-0">
                  {project.objectives.map((o) => (
                    <div key={o} className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary/60" />
                      <span>{o}</span>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">Progress & Timeline</CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="mb-4 flex items-center gap-3">
                    <Progress value={project.progress} className="h-2 flex-1" />
                    <span className="text-sm font-medium">{project.progress}%</span>
                  </div>
                  <div className="relative space-y-4 pl-4">
                    <div className="absolute bottom-1 left-[6px] top-1 w-px bg-border" />
                    {project.milestones.map((m) => (
                      <div key={m.id} className="relative flex items-center gap-3">
                        <span
                          className={cn(
                            "absolute -left-[13px] flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 bg-background",
                            m.done ? "border-primary" : "border-muted-foreground/40"
                          )}
                        >
                          {m.done && <span className="h-1.5 w-1.5 rounded-full bg-primary" />}
                        </span>
                        <span className={cn("text-sm", m.done && "text-muted-foreground line-through")}>
                          {m.title}
                        </span>
                        <span className="ml-auto text-xs text-muted-foreground">
                          {new Date(m.date).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                          })}
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-4">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2 text-base">
                    <Users className="h-4 w-4 text-primary" /> Team
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 pt-0">
                  {project.memberIds.map((id) => {
                    const m = personById(id);
                    return (
                      <div key={id} className="flex items-center gap-2.5">
                        <Avatar name={m.name} size="sm" />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-medium">{m.name}</p>
                          <p className="truncate text-xs text-muted-foreground">{m.role}</p>
                        </div>
                      </div>
                    );
                  })}
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2 text-base">
                    <Wallet className="h-4 w-4 text-primary" /> Budget
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="flex items-end justify-between">
                    <span className="text-2xl font-semibold">
                      {formatCurrency(project.budgetSpent)}
                    </span>
                    <span className="text-sm text-muted-foreground">
                      / {formatCurrency(project.budget)}
                    </span>
                  </div>
                  <Progress
                    value={budgetPct}
                    className="mt-3 h-2"
                    indicatorClassName={budgetPct > 85 ? "bg-destructive" : ""}
                  />
                  <p className="mt-1.5 text-xs text-muted-foreground">
                    {budgetPct}% of budget consumed
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        {/* Tasks */}
        <TabsContent value="tasks" className="mt-4">
          <Card>
            <CardContent className="divide-y divide-border p-0">
              {projectTasks.length ? (
                projectTasks.map((t) => (
                  <div
                    key={t.id}
                    onClick={() => openTask(t.id)}
                    className="flex cursor-pointer items-center gap-3 px-4 py-3 hover:bg-secondary/30"
                  >
                    <Circle className="h-4 w-4 text-muted-foreground/50" />
                    <span className="flex-1 text-sm font-medium">{t.title}</span>
                    <PriorityFlag priority={t.priority} showLabel={false} />
                    <TaskStatusBadge status={t.status} />
                    <Avatar name={personById(t.ownerId).name} size="xs" />
                  </div>
                ))
              ) : (
                <p className="p-6 text-center text-sm text-muted-foreground">
                  No tasks yet.
                </p>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Milestones */}
        <TabsContent value="milestones" className="mt-4">
          <div className="grid gap-3 sm:grid-cols-2">
            {project.milestones.map((m) => (
              <Card key={m.id}>
                <CardContent className="flex items-center gap-3 p-4">
                  <Flag className={cn("h-5 w-5", m.done ? "text-primary" : "text-muted-foreground")} />
                  <div className="flex-1">
                    <p className="font-medium">{m.title}</p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(m.date).toLocaleDateString("en-US", {
                        month: "long",
                        day: "numeric",
                      })}
                    </p>
                  </div>
                  {m.done ? (
                    <span className="rounded-full bg-success/15 px-2 py-0.5 text-xs text-success">
                      Done
                    </span>
                  ) : (
                    <span className="rounded-full bg-secondary px-2 py-0.5 text-xs text-muted-foreground">
                      Upcoming
                    </span>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Risks */}
        <TabsContent value="risks" className="mt-4">
          <div className="space-y-3">
            {project.risks.length ? (
              project.risks.map((r) => (
                <Card key={r.id}>
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="font-medium">{r.title}</p>
                          <PriorityFlag priority={r.severity} />
                          <span className="text-xs text-muted-foreground">
                            · {r.likelihood} likelihood
                          </span>
                        </div>
                        <p className="mt-1 text-sm text-muted-foreground">
                          <span className="font-medium text-foreground">Mitigation:</span>{" "}
                          {r.mitigation}
                        </p>
                        <p className="mt-1 text-xs text-muted-foreground">
                          Owner: {personById(r.owner).name}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : (
              <Card>
                <CardContent className="p-6 text-center text-sm text-muted-foreground">
                  No active risks. 🎉
                </CardContent>
              </Card>
            )}
          </div>
        </TabsContent>

        {/* Budget */}
        <TabsContent value="budget" className="mt-4">
          <Card>
            <CardContent className="p-6">
              <div className="grid gap-6 sm:grid-cols-3">
                <div>
                  <p className="text-sm text-muted-foreground">Total budget</p>
                  <p className="mt-1 text-2xl font-semibold">{formatCurrency(project.budget)}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Spent</p>
                  <p className="mt-1 text-2xl font-semibold">{formatCurrency(project.budgetSpent)}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Remaining</p>
                  <p className="mt-1 text-2xl font-semibold text-success">
                    {formatCurrency(project.budget - project.budgetSpent)}
                  </p>
                </div>
              </div>
              <Progress
                value={budgetPct}
                className="mt-6 h-3"
                indicatorClassName={budgetPct > 85 ? "bg-destructive" : ""}
              />
            </CardContent>
          </Card>
        </TabsContent>

        {/* Meetings */}
        <TabsContent value="meetings" className="mt-4">
          <div className="space-y-3">
            {projectMeetings.length ? (
              projectMeetings.map((m) => (
                <Card key={m.id}>
                  <CardContent className="flex items-center gap-3 p-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary text-xs font-semibold">
                      {m.start.slice(11, 16)}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium">{m.title}</p>
                      <p className="text-xs text-muted-foreground">{m.location}</p>
                    </div>
                    <AvatarStack names={m.attendeeIds.map((id) => personById(id).name)} size="xs" max={3} />
                  </CardContent>
                </Card>
              ))
            ) : (
              <Card>
                <CardContent className="p-6 text-center text-sm text-muted-foreground">
                  No meetings scheduled.
                </CardContent>
              </Card>
            )}
          </div>
        </TabsContent>

        {/* Docs */}
        <TabsContent value="docs" className="mt-4">
          <div className="grid gap-3 sm:grid-cols-2">
            {projectDocs.length ? (
              projectDocs.map((d) => (
                <Card key={d.id} className="cursor-pointer transition-colors hover:border-primary/40">
                  <CardContent className="flex items-center gap-3 p-4">
                    <span className="text-2xl">{d.icon}</span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-medium">{d.title}</p>
                      <p className="truncate text-xs text-muted-foreground">{d.excerpt}</p>
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : (
              <p className="text-sm text-muted-foreground">No documents linked.</p>
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
