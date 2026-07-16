"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  CheckSquare,
  Plus,
  LayoutGrid,
  List,
  MessageSquare,
  Paperclip,
  CalendarDays,
  Check,
} from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/misc";
import { Avatar } from "@/components/ui/avatar";
import {
  PriorityFlag,
  TaskStatusBadge,
  taskStatusMeta,
} from "@/components/shared/status";
import { personById, projectById } from "@/lib/data";
import { useWorkspace } from "@/lib/store/workspace-store";
import { cn } from "@/lib/utils";
import type { TaskStatus } from "@/lib/types";

const BOARD: TaskStatus[] = ["todo", "in_progress", "waiting", "review", "done"];

export default function TasksPage() {
  const { tasks, toggleDone, openTask, addTask } = useWorkspace();

  const newInColumn = (status: TaskStatus) => {
    const t = addTask({ title: "New task", status });
    openTask(t.id);
  };

  return (
    <div className="space-y-5">
      <PageHeader
        title="Tasks"
        description="Powerful, keyboard-first task management."
        icon={CheckSquare}
        actions={
          <Button size="sm" className="gap-1.5" onClick={() => newInColumn("todo")}>
            <Plus className="h-4 w-4" /> New Task
            <kbd className="ml-1 rounded border border-primary-foreground/30 px-1 text-[10px]">N</kbd>
          </Button>
        }
      />

      <Tabs defaultValue="board">
        <TabsList>
          <TabsTrigger value="board"><LayoutGrid className="h-4 w-4" /> Kanban</TabsTrigger>
          <TabsTrigger value="list"><List className="h-4 w-4" /> List</TabsTrigger>
          <TabsTrigger value="table"><CalendarDays className="h-4 w-4" /> Table</TabsTrigger>
        </TabsList>

        {/* Kanban */}
        <TabsContent value="board" className="mt-4">
          <div className="no-scrollbar flex gap-4 overflow-x-auto pb-2">
            {BOARD.map((status) => {
              const items = tasks.filter((t) => t.status === status);
              const meta = taskStatusMeta[status];
              return (
                <div key={status} className="w-[280px] shrink-0">
                  <div className="mb-3 flex items-center gap-2 px-1">
                    <span className={cn("h-2 w-2 rounded-full", meta.dot)} />
                    <span className="text-sm font-medium">{meta.label}</span>
                    <span className="rounded-full bg-secondary px-1.5 text-xs text-muted-foreground">
                      {items.length}
                    </span>
                  </div>
                  <div className="space-y-2.5">
                    {items.map((t, i) => {
                      const project = t.projectId ? projectById(t.projectId) : null;
                      return (
                        <motion.div
                          key={t.id}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: i * 0.03 }}
                        >
                          <Card
                            onClick={() => openTask(t.id)}
                            className="cursor-pointer transition-all hover:border-primary/40 hover:shadow-md"
                          >
                            <CardContent className="p-3.5">
                              {project && (
                                <div className="mb-1.5 flex items-center gap-1.5">
                                  <span
                                    className="h-2 w-2 rounded-full"
                                    style={{ background: project.color }}
                                  />
                                  <span className="text-[11px] text-muted-foreground">
                                    {project.name}
                                  </span>
                                </div>
                              )}
                              <p className="text-sm font-medium leading-snug">{t.title}</p>
                              {t.subtasks && (
                                <p className="mt-1.5 text-xs text-muted-foreground">
                                  {t.subtasks.filter((s) => s.done).length}/{t.subtasks.length} subtasks
                                </p>
                              )}
                              <div className="mt-3 flex items-center justify-between">
                                <PriorityFlag priority={t.priority} showLabel={false} />
                                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                  {t.commentsCount ? (
                                    <span className="flex items-center gap-0.5">
                                      <MessageSquare className="h-3 w-3" /> {t.commentsCount}
                                    </span>
                                  ) : null}
                                  {t.attachmentsCount ? (
                                    <span className="flex items-center gap-0.5">
                                      <Paperclip className="h-3 w-3" /> {t.attachmentsCount}
                                    </span>
                                  ) : null}
                                  <Avatar name={personById(t.ownerId).name} size="xs" />
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        </motion.div>
                      );
                    })}
                    <button
                      onClick={() => newInColumn(status)}
                      className="flex w-full items-center gap-1.5 rounded-lg border border-dashed border-border px-3 py-2 text-xs text-muted-foreground hover:border-primary/40 hover:text-foreground"
                    >
                      <Plus className="h-3.5 w-3.5" /> Add task
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </TabsContent>

        {/* List */}
        <TabsContent value="list" className="mt-4">
          <Card>
            <CardContent className="divide-y divide-border p-0">
              {tasks.map((t) => (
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
                      t.status === "done"
                        ? "border-success bg-success text-white"
                        : "border-muted-foreground/40 group-hover:border-primary"
                    )}
                  >
                    {t.status === "done" && <Check className="h-2.5 w-2.5" />}
                  </button>
                  <span className={cn("flex-1 truncate text-sm font-medium", t.status === "done" && "text-muted-foreground line-through")}>
                    {t.title}
                  </span>
                  {t.projectId && (
                    <span className="hidden text-xs text-muted-foreground sm:inline">
                      {projectById(t.projectId)?.key}
                    </span>
                  )}
                  <PriorityFlag priority={t.priority} showLabel={false} />
                  <TaskStatusBadge status={t.status} />
                  <Avatar name={personById(t.ownerId).name} size="xs" />
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Table */}
        <TabsContent value="table" className="mt-4">
          <Card>
            <CardContent className="overflow-x-auto p-0">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border text-left text-xs text-muted-foreground">
                    <th className="px-4 py-3 font-medium">Task</th>
                    <th className="px-4 py-3 font-medium">Status</th>
                    <th className="px-4 py-3 font-medium">Priority</th>
                    <th className="px-4 py-3 font-medium">Owner</th>
                    <th className="px-4 py-3 font-medium">Due</th>
                    <th className="px-4 py-3 font-medium">Est.</th>
                  </tr>
                </thead>
                <tbody>
                  {tasks.map((t) => (
                    <tr
                      key={t.id}
                      onClick={() => openTask(t.id)}
                      className="cursor-pointer border-b border-border/60 hover:bg-secondary/30"
                    >
                      <td className="px-4 py-3 font-medium">{t.title}</td>
                      <td className="px-4 py-3"><TaskStatusBadge status={t.status} /></td>
                      <td className="px-4 py-3"><PriorityFlag priority={t.priority} /></td>
                      <td className="px-4 py-3 text-muted-foreground">{personById(t.ownerId).name}</td>
                      <td className="px-4 py-3 text-muted-foreground">
                        {t.dueDate
                          ? new Date(t.dueDate).toLocaleDateString("en-US", { month: "short", day: "numeric" })
                          : "—"}
                      </td>
                      <td className="px-4 py-3 text-muted-foreground">
                        {t.estimatedHours ? `${t.estimatedHours}h` : "—"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
