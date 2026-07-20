"use client";

import * as React from "react";
import type { Task, Priority, TaskStatus } from "@/lib/types";
import { tasks as seedTasks, CURRENT_USER_ID } from "@/lib/data";

// ---------------------------------------------------------------------------
// Workspace store — the persistent, client-side source of truth for the things
// you operate day to day (tasks). Backed by localStorage so what you enter
// survives reloads and is available offline. Seeded once from the demo data;
// after that, it's *your* data. (Swap the localStorage layer for an API/DB
// later without touching consumers.)
// ---------------------------------------------------------------------------

const STORAGE_KEY = "nucleus.tasks.v2";
const NOTES_KEY = "nucleus.notes.v1";

export interface Note {
  id: string;
  text: string;
  updatedAt: number;
}

function genId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return `t_${crypto.randomUUID().slice(0, 8)}`;
  }
  return `t_${Math.random().toString(36).slice(2, 10)}`;
}

export interface NewTaskInput {
  title: string;
  description?: string;
  status?: TaskStatus;
  priority?: Priority;
  projectId?: string;
  dueDate?: string;
  estimatedHours?: number;
  tags?: string[];
}

interface WorkspaceState {
  tasks: Task[];
  hydrated: boolean;
  addTask: (input: NewTaskInput) => Task;
  updateTask: (id: string, patch: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  toggleDone: (id: string) => void;
  toggleSubtask: (taskId: string, subtaskId: string) => void;
  cyclePriority: (id: string) => void;
  // Task detail drawer
  openTaskId: string | null;
  openTask: (id: string) => void;
  closeTask: () => void;
  resetToSeed: () => void;
  // Quick notes
  notes: Note[];
  addNote: (text: string) => void;
  updateNote: (id: string, text: string) => void;
  deleteNote: (id: string) => void;
}

const WorkspaceContext = React.createContext<WorkspaceState | null>(null);

export function useWorkspace() {
  const ctx = React.useContext(WorkspaceContext);
  if (!ctx) throw new Error("useWorkspace must be used within WorkspaceProvider");
  return ctx;
}

const PRIORITY_CYCLE: Priority[] = ["low", "medium", "high", "critical"];

export function WorkspaceProvider({ children }: { children: React.ReactNode }) {
  // Start from seed so server and first client render match (no hydration
  // mismatch); then load persisted data after mount.
  const [tasks, setTasks] = React.useState<Task[]>(seedTasks);
  const [notes, setNotes] = React.useState<Note[]>([]);
  const [hydrated, setHydrated] = React.useState(false);
  const [openTaskId, setOpenTaskId] = React.useState<string | null>(null);

  React.useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Task[];
        if (Array.isArray(parsed)) setTasks(parsed);
      }
      const rawNotes = localStorage.getItem(NOTES_KEY);
      if (rawNotes) {
        const parsed = JSON.parse(rawNotes) as Note[];
        if (Array.isArray(parsed)) setNotes(parsed);
      }
    } catch {
      /* ignore corrupt storage */
    }
    setHydrated(true);
  }, []);

  React.useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch {
      /* storage full / unavailable */
    }
  }, [tasks, hydrated]);

  React.useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
    } catch {
      /* storage full / unavailable */
    }
  }, [notes, hydrated]);

  const addNote = React.useCallback((text: string) => {
    setNotes((prev) => [
      { id: `n_${Date.now()}`, text, updatedAt: Date.now() },
      ...prev,
    ]);
  }, []);
  const updateNote = React.useCallback((id: string, text: string) => {
    setNotes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, text, updatedAt: Date.now() } : n))
    );
  }, []);
  const deleteNote = React.useCallback((id: string) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  }, []);

  const addTask = React.useCallback((input: NewTaskInput): Task => {
    const task: Task = {
      id: genId(),
      title: input.title,
      description: input.description,
      status: input.status ?? "todo",
      priority: input.priority ?? "medium",
      projectId: input.projectId,
      tags: input.tags ?? [],
      ownerId: CURRENT_USER_ID,
      followerIds: [],
      dueDate: input.dueDate,
      estimatedHours: input.estimatedHours,
      subtasks: [],
    };
    setTasks((prev) => [task, ...prev]);
    return task;
  }, []);

  const updateTask = React.useCallback((id: string, patch: Partial<Task>) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, ...patch } : t)));
  }, []);

  const deleteTask = React.useCallback((id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
    setOpenTaskId((cur) => (cur === id ? null : cur));
  }, []);

  const toggleDone = React.useCallback((id: string) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id
          ? { ...t, status: t.status === "done" ? "todo" : "done" }
          : t
      )
    );
  }, []);

  const toggleSubtask = React.useCallback((taskId: string, subtaskId: string) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === taskId
          ? {
              ...t,
              subtasks: t.subtasks?.map((s) =>
                s.id === subtaskId ? { ...s, done: !s.done } : s
              ),
            }
          : t
      )
    );
  }, []);

  const cyclePriority = React.useCallback((id: string) => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id !== id) return t;
        const next =
          PRIORITY_CYCLE[(PRIORITY_CYCLE.indexOf(t.priority) + 1) % PRIORITY_CYCLE.length];
        return { ...t, priority: next };
      })
    );
  }, []);

  const resetToSeed = React.useCallback(() => {
    setTasks(seedTasks);
  }, []);

  const value: WorkspaceState = {
    tasks,
    hydrated,
    addTask,
    updateTask,
    deleteTask,
    toggleDone,
    toggleSubtask,
    cyclePriority,
    openTaskId,
    openTask: setOpenTaskId,
    closeTask: () => setOpenTaskId(null),
    resetToSeed,
    notes,
    addNote,
    updateNote,
    deleteNote,
  };

  return (
    <WorkspaceContext.Provider value={value}>
      {children}
    </WorkspaceContext.Provider>
  );
}
