"use client";

import * as React from "react";
import {
  CircleUser,
  Play,
  Pause,
  Timer,
  Target,
  Flame,
  CheckCircle2,
} from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress, Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/misc";
import { PriorityFlag, TaskStatusBadge } from "@/components/shared/status";
import { projectById, CURRENT_USER_ID } from "@/lib/data";
import { useWorkspace } from "@/lib/store/workspace-store";
import { cn } from "@/lib/utils";
import type { Task } from "@/lib/types";

export default function MyWorkPage() {
  const { tasks } = useWorkspace();
  const [running, setRunning] = React.useState(false);
  const [seconds, setSeconds] = React.useState(1_530); // 25:30

  React.useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [running]);

  const mine = tasks.filter(
    (t) => t.ownerId === CURRENT_USER_ID && t.status !== "done"
  );
  const today = mine.filter((t) => t.dueDate === "2026-07-16");
  const week = mine;
  const waiting = mine.filter((t) => t.status === "waiting");
  const doneToday = tasks.filter((t) => t.status === "done").slice(0, 3);

  const fmt = (s: number) =>
    `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

  return (
    <div className="space-y-5">
      <PageHeader
        title="My Work"
        description="Your personal command center for the day."
        icon={CircleUser}
      />

      {/* Stats + timer */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Target className="h-4 w-4" />
              <span className="text-xs font-medium">Daily Goal</span>
            </div>
            <p className="mt-2 text-2xl font-semibold">4 / 6</p>
            <Progress value={66} className="mt-2 h-1.5" />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Flame className="h-4 w-4 text-orange-400" />
              <span className="text-xs font-medium">Productivity</span>
            </div>
            <p className="mt-2 text-2xl font-semibold">92</p>
            <p className="mt-1 text-xs text-success">+8 vs last week</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Timer className="h-4 w-4" />
              <span className="text-xs font-medium">Tracked Today</span>
            </div>
            <p className="mt-2 text-2xl font-semibold">3h 12m</p>
            <p className="mt-1 text-xs text-muted-foreground">of 6.5h planned</p>
          </CardContent>
        </Card>
        <Card className="border-primary/30 bg-primary/[0.04]">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Timer className="h-4 w-4 text-primary" />
              <span className="text-xs font-medium">Focus Timer</span>
            </div>
            <div className="mt-2 flex items-center justify-between">
              <span className="font-mono text-2xl font-semibold tabular-nums">{fmt(seconds)}</span>
              <Button
                size="icon-sm"
                variant={running ? "secondary" : "default"}
                onClick={() => setRunning((r) => !r)}
              >
                {running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="today">
        <TabsList>
          <TabsTrigger value="today">Today</TabsTrigger>
          <TabsTrigger value="week">This Week</TabsTrigger>
          <TabsTrigger value="waiting">Waiting</TabsTrigger>
          <TabsTrigger value="completed">Completed</TabsTrigger>
        </TabsList>

        <TabsContent value="today" className="mt-4">
          <TaskList items={today} />
        </TabsContent>
        <TabsContent value="week" className="mt-4">
          <TaskList items={week} />
        </TabsContent>
        <TabsContent value="waiting" className="mt-4">
          <TaskList items={waiting} />
        </TabsContent>
        <TabsContent value="completed" className="mt-4">
          <TaskList items={doneToday} />
        </TabsContent>
      </Tabs>
    </div>
  );
}

function TaskList({ items }: { items: Task[] }) {
  const { toggleDone, openTask } = useWorkspace();
  if (!items.length)
    return (
      <Card>
        <CardContent className="p-8 text-center text-sm text-muted-foreground">
          Nothing here. Enjoy the calm. ✨
        </CardContent>
      </Card>
    );
  return (
    <Card>
      <CardContent className="divide-y divide-border p-0">
        {items.map((t) => {
          const project = t.projectId ? projectById(t.projectId) : null;
          const done = t.status === "done";
          return (
            <div
              key={t.id}
              onClick={() => openTask(t.id)}
              className="group flex cursor-pointer items-center gap-3 px-4 py-3 hover:bg-secondary/30"
            >
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  toggleDone(t.id);
                }}
                className={cn(
                  "flex h-4 w-4 shrink-0 items-center justify-center rounded-full border-2",
                  done ? "border-success bg-success text-white" : "border-muted-foreground/40 group-hover:border-primary"
                )}
              >
                {done && <CheckCircle2 className="h-3 w-3" />}
              </button>
              <div className="min-w-0 flex-1">
                <p className={cn("truncate text-sm font-medium", done && "text-muted-foreground line-through")}>
                  {t.title}
                </p>
                {project && (
                  <p className="text-xs text-muted-foreground">{project.name}</p>
                )}
              </div>
              <PriorityFlag priority={t.priority} showLabel={false} />
              <TaskStatusBadge status={t.status} />
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
