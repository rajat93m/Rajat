# Nucleus — AI-Powered Business Operating System

> One application to run your entire business. Instead of opening 20 apps a day,
> open one. Nucleus combines project management, docs, meetings, CRM, approvals,
> goals, reporting and AI into a single, premium, keyboard-first experience.

Design language inspired by **Linear · Notion · Superhuman · Raycast · Arc ·
Apple · Stripe** — modern, minimal, fast, dark-mode-first.

![Nucleus](https://img.shields.io/badge/status-foundation-6366f1) ![Next.js](https://img.shields.io/badge/Next.js-15-000) ![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6)

---

## ✨ What's built

A **fully working, production-building foundation** that establishes the
architecture and design system for the complete vision.

### Core experience
- **Premium collapsible sidebar** (icon-only mode) with all 17 sections, grouped
  and animated.
- **Command Palette (⌘K)** — Raycast-style, with actions, navigation and search
  across projects, tasks, docs, people and CRM.
- **Floating Quick Add** — create Task / Project / Meeting / Note / Document /
  Reminder / Voice Note from anywhere, with AI field auto-detection.
- **Global keyboard shortcuts** — `⌘K` palette, `/` search, `N` task, `P` project,
  `M` meeting, `⌘B` toggle sidebar.
- **Dark mode by default** with light theme, live **accent-color** switching, and
  a full theme system built on CSS variables.
- **Responsive** across desktop, tablet and mobile (dedicated mobile nav drawer).
- Smooth **Framer Motion** animations, glassmorphism on floating surfaces.

### Screens
| Section | Highlights |
|---|---|
| **Dashboard** | AI Morning Brief, KPIs, priorities, overdue, waiting-for, schedule, pinned, recent files, activity, business-health chart, weather |
| **Projects** | Board / List / Table views; rich **project detail** with Overview, Objectives, Timeline, Milestones, Risks, Budget, Meetings, Docs, Team, AI summary |
| **Tasks** | Kanban / List / Table, priorities, subtasks, AI suggestions |
| **My Work** | Today/Week/Waiting/Completed, focus timer, productivity score, daily goal |
| **Inbox** | Grouped, actionable notifications (snooze/mute/read) |
| **Meetings** | Agenda, attendees, AI summary, auto-created action items, decisions |
| **Calendar** | Month grid with events, agenda rail, Google/Outlook sync UI |
| **Documents** | Notion-style block editor preview with AI writing |
| **Files** | Grid/list repository with search, filters, versions |
| **CRM** | Pipeline board + accounts table, companies/contacts/deals |
| **Goals** | Company/Department/Personal OKRs with AI progress analysis |
| **Approvals** | Approve/reject workflow across budgets, hiring, travel, invoices |
| **People** | Profiles, workload, capacity, performance, availability |
| **Reports** | Revenue, distribution, workload, burn-down, project health charts |
| **AI Assistant** | Interactive chat with context-aware, workspace-grounded answers |
| **Automation** | Visual when → then workflow builder with live toggles |
| **Settings** | Theme, accent, notifications, integrations (23), keyboard, AI prefs |

## 🏗 Architecture

```
app/
  (app)/               # Authenticated shell: sidebar + topbar + overlays
    dashboard/ projects/ tasks/ ... settings/
  layout.tsx           # Theme + app providers, fonts
components/
  ui/                  # Design-system primitives (button, card, badge, avatar…)
  shared/              # Status/priority/health helpers, page header
  layout/              # Sidebar, topbar, mobile nav
  command-palette.tsx  # ⌘K
  quick-add.tsx        # Floating create
  charts.tsx           # Recharts wrappers
  app-store.tsx        # Global UI state + keyboard shortcuts
lib/
  types.ts             # Domain model (Project, Task, Meeting, CRM, Goal…)
  data.ts              # Realistic seed data for every domain
  nav.ts               # Sidebar navigation config
```

**Modular & extensible by design:** new sections are a nav entry + a route; new
widgets compose from `ui/` primitives; the domain model in `lib/types.ts` is the
single source of truth, ready to swap the mock `lib/data.ts` for a real API.

## 🧱 Stack
- **Next.js 15** (App Router) · **React 19** · **TypeScript**
- **Tailwind CSS** with a token-based theme · **tailwindcss-animate**
- **Framer Motion** · **Recharts** · **cmdk** · **lucide-react** · **next-themes**

## 🚀 Getting started
```bash
npm install
npm run dev     # http://localhost:3000  (redirects to /dashboard)
npm run build   # production build
```

## 🗺 Roadmap (next layers)
- Persistence layer + real auth; swap mock data for API/DB
- Live AI (Claude/OpenAI) wiring for the brief, summaries and chat
- Drag-and-drop on Kanban/pipeline boards; real-time collaboration
- Full document editor (blocks, version history, mentions)
- Real integrations (Google, Microsoft 365, Slack, Shopify, FedEx…)
- Offline mode + optimistic sync

---

_Built as the foundation of a Business OS — a single place for a founder, CEO or
manager to run everything._
