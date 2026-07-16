import { cn } from "@/lib/utils";
import type {
  Priority,
  TaskStatus,
  ProjectStatus,
} from "@/lib/types";

// -- Priority -----------------------------------------------------------------
const priorityConfig: Record<Priority, { label: string; dot: string; text: string }> = {
  critical: { label: "Critical", dot: "bg-red-500", text: "text-red-400" },
  high: { label: "High", dot: "bg-orange-500", text: "text-orange-400" },
  medium: { label: "Medium", dot: "bg-yellow-500", text: "text-yellow-400" },
  low: { label: "Low", dot: "bg-sky-500", text: "text-sky-400" },
};

export function PriorityFlag({ priority, showLabel = true }: { priority: Priority; showLabel?: boolean }) {
  const c = priorityConfig[priority];
  return (
    <span className={cn("inline-flex items-center gap-1.5 text-xs font-medium", c.text)}>
      <span className={cn("h-1.5 w-1.5 rounded-full", c.dot)} />
      {showLabel && c.label}
    </span>
  );
}

// -- Task status --------------------------------------------------------------
const taskStatusConfig: Record<TaskStatus, { label: string; dot: string; bg: string }> = {
  inbox: { label: "Inbox", dot: "bg-slate-400", bg: "bg-slate-500/10 text-slate-300" },
  backlog: { label: "Backlog", dot: "bg-slate-400", bg: "bg-slate-500/10 text-slate-300" },
  todo: { label: "To Do", dot: "bg-zinc-400", bg: "bg-zinc-500/10 text-zinc-300" },
  in_progress: { label: "In Progress", dot: "bg-blue-500", bg: "bg-blue-500/10 text-blue-300" },
  waiting: { label: "Waiting", dot: "bg-amber-500", bg: "bg-amber-500/10 text-amber-300" },
  review: { label: "Review", dot: "bg-purple-500", bg: "bg-purple-500/10 text-purple-300" },
  done: { label: "Done", dot: "bg-emerald-500", bg: "bg-emerald-500/10 text-emerald-300" },
  cancelled: { label: "Cancelled", dot: "bg-zinc-500", bg: "bg-zinc-500/10 text-zinc-400" },
};

export function TaskStatusBadge({ status }: { status: TaskStatus }) {
  const c = taskStatusConfig[status];
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-medium", c.bg)}>
      <span className={cn("h-1.5 w-1.5 rounded-full", c.dot)} />
      {c.label}
    </span>
  );
}

export const taskStatusMeta = taskStatusConfig;

// -- Project status -----------------------------------------------------------
const projectStatusConfig: Record<ProjectStatus, { label: string; bg: string }> = {
  planning: { label: "Planning", bg: "bg-sky-500/10 text-sky-300" },
  active: { label: "Active", bg: "bg-emerald-500/10 text-emerald-300" },
  on_hold: { label: "On Hold", bg: "bg-amber-500/10 text-amber-300" },
  blocked: { label: "Blocked", bg: "bg-red-500/10 text-red-300" },
  completed: { label: "Completed", bg: "bg-primary/10 text-primary" },
  cancelled: { label: "Cancelled", bg: "bg-zinc-500/10 text-zinc-400" },
};

export function ProjectStatusBadge({ status }: { status: ProjectStatus }) {
  const c = projectStatusConfig[status];
  return (
    <span className={cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium", c.bg)}>
      {c.label}
    </span>
  );
}

// -- Health -------------------------------------------------------------------
const healthConfig = {
  on_track: { label: "On Track", dot: "bg-emerald-500", text: "text-emerald-400" },
  at_risk: { label: "At Risk", dot: "bg-amber-500", text: "text-amber-400" },
  off_track: { label: "Off Track", dot: "bg-red-500", text: "text-red-400" },
} as const;

export function HealthBadge({ health }: { health: keyof typeof healthConfig }) {
  const c = healthConfig[health];
  return (
    <span className={cn("inline-flex items-center gap-1.5 text-xs font-medium", c.text)}>
      <span className={cn("h-2 w-2 rounded-full", c.dot)} />
      {c.label}
    </span>
  );
}
