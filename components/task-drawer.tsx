"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Trash2,
  Plus,
  CalendarDays,
  Clock,
  FolderKanban,
  Check,
} from "lucide-react";
import { useWorkspace } from "@/lib/store/workspace-store";
import { projects, personById } from "@/lib/data";
import { Avatar } from "@/components/ui/avatar";
import { Input } from "@/components/ui/misc";
import { cn } from "@/lib/utils";
import type { Priority, TaskStatus } from "@/lib/types";
import { taskStatusMeta } from "@/components/shared/status";

const STATUSES: TaskStatus[] = [
  "backlog",
  "todo",
  "in_progress",
  "waiting",
  "review",
  "done",
];
const PRIORITIES: { value: Priority; label: string; dot: string }[] = [
  { value: "critical", label: "Critical", dot: "bg-red-500" },
  { value: "high", label: "High", dot: "bg-orange-500" },
  { value: "medium", label: "Medium", dot: "bg-yellow-500" },
  { value: "low", label: "Low", dot: "bg-sky-500" },
];

export function TaskDrawer() {
  const { tasks, openTaskId, closeTask, updateTask, deleteTask, toggleSubtask } =
    useWorkspace();
  const task = tasks.find((t) => t.id === openTaskId) ?? null;
  const [newSub, setNewSub] = React.useState("");

  return (
    <AnimatePresence>
      {task && (
        <div className="fixed inset-0 z-[80]">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={closeTask}
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 380, damping: 38 }}
            className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col border-l border-border bg-surface shadow-2xl sm:max-w-lg"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-border px-4 py-3">
              <span className="text-xs font-medium text-muted-foreground">
                Task · {task.id}
              </span>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => deleteTask(task.id)}
                  className="flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                  title="Delete task"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
                <button
                  onClick={closeTask}
                  className="flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground hover:bg-secondary"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="no-scrollbar flex-1 overflow-y-auto px-5 py-4">
              {/* Title */}
              <textarea
                value={task.title}
                onChange={(e) => updateTask(task.id, { title: e.target.value })}
                rows={2}
                className="w-full resize-none bg-transparent text-lg font-semibold outline-none placeholder:text-muted-foreground"
                placeholder="Task title"
              />

              {/* Status pills */}
              <Field label="Status">
                <div className="flex flex-wrap gap-1.5">
                  {STATUSES.map((s) => (
                    <button
                      key={s}
                      onClick={() => updateTask(task.id, { status: s })}
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium transition-colors",
                        task.status === s
                          ? taskStatusMeta[s].bg
                          : "bg-secondary/60 text-muted-foreground hover:bg-secondary"
                      )}
                    >
                      <span className={cn("h-1.5 w-1.5 rounded-full", taskStatusMeta[s].dot)} />
                      {taskStatusMeta[s].label}
                    </button>
                  ))}
                </div>
              </Field>

              {/* Priority */}
              <Field label="Priority">
                <div className="flex flex-wrap gap-1.5">
                  {PRIORITIES.map((p) => (
                    <button
                      key={p.value}
                      onClick={() => updateTask(task.id, { priority: p.value })}
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors",
                        task.priority === p.value
                          ? "border-primary/50 bg-primary/10 text-foreground"
                          : "border-border text-muted-foreground hover:bg-secondary"
                      )}
                    >
                      <span className={cn("h-1.5 w-1.5 rounded-full", p.dot)} />
                      {p.label}
                    </button>
                  ))}
                </div>
              </Field>

              {/* Project + due + estimate */}
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                    <FolderKanban className="h-3.5 w-3.5" /> Project
                  </label>
                  <select
                    value={task.projectId ?? ""}
                    onChange={(e) =>
                      updateTask(task.id, { projectId: e.target.value || undefined })
                    }
                    className="h-9 w-full rounded-lg border border-input bg-background px-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <option value="">No project</option>
                    {projects.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                    <CalendarDays className="h-3.5 w-3.5" /> Due date
                  </label>
                  <Input
                    type="date"
                    value={task.dueDate ?? ""}
                    onChange={(e) =>
                      updateTask(task.id, { dueDate: e.target.value || undefined })
                    }
                  />
                </div>
              </div>

              {/* Description */}
              <Field label="Description">
                <textarea
                  value={task.description ?? ""}
                  onChange={(e) => updateTask(task.id, { description: e.target.value })}
                  rows={4}
                  placeholder="Add more detail…"
                  className="w-full resize-none rounded-lg border border-input bg-background p-2.5 text-sm outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
                />
              </Field>

              {/* Subtasks */}
              <Field label={`Subtasks${task.subtasks?.length ? ` · ${task.subtasks.filter((s) => s.done).length}/${task.subtasks.length}` : ""}`}>
                <div className="space-y-1.5">
                  {task.subtasks?.map((s) => (
                    <div key={s.id} className="flex items-center gap-2.5">
                      <button
                        onClick={() => toggleSubtask(task.id, s.id)}
                        className={cn(
                          "flex h-4 w-4 shrink-0 items-center justify-center rounded border-2",
                          s.done
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-muted-foreground/40"
                        )}
                      >
                        {s.done && <Check className="h-2.5 w-2.5" />}
                      </button>
                      <span className={cn("text-sm", s.done && "text-muted-foreground line-through")}>
                        {s.title}
                      </span>
                    </div>
                  ))}
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!newSub.trim()) return;
                      updateTask(task.id, {
                        subtasks: [
                          ...(task.subtasks ?? []),
                          { id: `s_${Date.now()}`, title: newSub.trim(), done: false },
                        ],
                      });
                      setNewSub("");
                    }}
                    className="flex items-center gap-2"
                  >
                    <Plus className="h-3.5 w-3.5 text-muted-foreground" />
                    <input
                      value={newSub}
                      onChange={(e) => setNewSub(e.target.value)}
                      placeholder="Add subtask"
                      className="flex-1 bg-transparent py-1 text-sm outline-none placeholder:text-muted-foreground"
                    />
                  </form>
                </div>
              </Field>

              {/* Owner */}
              <Field label="Owner">
                <div className="flex items-center gap-2 text-sm">
                  <Avatar name={personById(task.ownerId).name} size="xs" />
                  {personById(task.ownerId).name}
                </div>
              </Field>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="mt-4">
      <p className="mb-1.5 text-xs font-medium text-muted-foreground">{label}</p>
      {children}
    </div>
  );
}
