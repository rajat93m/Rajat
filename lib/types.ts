// ---------------------------------------------------------------------------
// Core domain types for Nucleus OS.
// Kept intentionally explicit and modular so new capabilities can be added
// without reshaping the existing model.
// ---------------------------------------------------------------------------

export type ID = string;

export type Priority = "critical" | "high" | "medium" | "low";

export type TaskStatus =
  | "inbox"
  | "backlog"
  | "todo"
  | "in_progress"
  | "waiting"
  | "review"
  | "done"
  | "cancelled";

export type ProjectStatus =
  | "planning"
  | "active"
  | "on_hold"
  | "blocked"
  | "completed"
  | "cancelled";

export type ApprovalStatus = "pending" | "approved" | "rejected";

export interface Person {
  id: ID;
  name: string;
  role: string;
  department: string;
  managerId?: ID;
  email: string;
  avatarColor?: string;
  workloadPct: number; // current utilization
  capacityHours: number; // weekly capacity
  availability: "available" | "busy" | "focus" | "off";
  skills: string[];
  performance: number; // 0-100
}

export interface Task {
  id: ID;
  title: string;
  description?: string;
  status: TaskStatus;
  priority: Priority;
  department?: string;
  projectId?: ID;
  tags: string[];
  ownerId: ID;
  followerIds: ID[];
  startDate?: string;
  dueDate?: string;
  estimatedHours?: number;
  actualHours?: number;
  dependsOn?: ID[];
  subtasks?: { id: ID; title: string; done: boolean }[];
  commentsCount?: number;
  attachmentsCount?: number;
  recurring?: boolean;
  aiSuggestion?: string;
}

export interface Milestone {
  id: ID;
  title: string;
  date: string;
  done: boolean;
}

export interface Risk {
  id: ID;
  title: string;
  severity: Priority;
  likelihood: "high" | "medium" | "low";
  owner: ID;
  mitigation: string;
}

export interface Project {
  id: ID;
  key: string;
  name: string;
  description: string;
  status: ProjectStatus;
  health: "on_track" | "at_risk" | "off_track";
  priority: Priority;
  progress: number; // 0-100
  leadId: ID;
  memberIds: ID[];
  startDate: string;
  dueDate: string;
  budget: number;
  budgetSpent: number;
  pinned?: boolean;
  color: string;
  objectives: string[];
  milestones: Milestone[];
  risks: Risk[];
  aiSummary: string;
  kpis: { label: string; value: string; delta?: number }[];
}

export interface Meeting {
  id: ID;
  title: string;
  start: string;
  end: string;
  attendeeIds: ID[];
  projectId?: ID;
  location: string;
  agenda: string[];
  hasRecording?: boolean;
  aiSummary?: string;
  actionItems?: { title: string; ownerId: ID }[];
  decisions?: string[];
}

export interface Doc {
  id: ID;
  title: string;
  icon: string;
  updatedAt: string;
  ownerId: ID;
  projectId?: ID;
  excerpt: string;
  favorite?: boolean;
  tags: string[];
}

export interface FileItem {
  id: ID;
  name: string;
  type: "pdf" | "image" | "sheet" | "doc" | "video" | "zip" | "figma";
  size: string;
  ownerId: ID;
  projectId?: ID;
  updatedAt: string;
  version: number;
  tags: string[];
}

export interface Company {
  id: ID;
  name: string;
  type: "customer" | "dealer" | "distributor" | "supplier" | "partner" | "lead";
  industry: string;
  region: string;
  value: number; // lifetime / pipeline value
  stage: "lead" | "qualified" | "proposal" | "negotiation" | "won" | "lost";
  ownerId: ID;
  health: "healthy" | "watch" | "at_risk";
  lastContact: string;
}

export interface Goal {
  id: ID;
  title: string;
  type: "company" | "department" | "personal";
  timeframe: string;
  progress: number;
  target: string;
  current: string;
  ownerId: ID;
  linkedProjectIds: ID[];
  aiAnalysis: string;
}

export interface Approval {
  id: ID;
  title: string;
  category:
    | "budget"
    | "purchase"
    | "travel"
    | "hiring"
    | "campaign"
    | "invoice"
    | "finance";
  amount?: number;
  requestedById: ID;
  status: ApprovalStatus;
  submittedAt: string;
  dueBy?: string;
  description: string;
}

export interface Automation {
  id: ID;
  name: string;
  enabled: boolean;
  trigger: string;
  actions: string[];
  runs: number;
  lastRun?: string;
}

export interface ActivityItem {
  id: ID;
  actorId: ID;
  verb: string;
  target: string;
  at: string;
  type: "task" | "project" | "doc" | "comment" | "approval" | "meeting";
}

export interface NotificationItem {
  id: ID;
  title: string;
  body: string;
  at: string;
  read: boolean;
  priority: Priority;
  group: "mentions" | "assigned" | "approvals" | "system";
}

export interface Integration {
  name: string;
  category: string;
  connected: boolean;
  icon: string;
}
