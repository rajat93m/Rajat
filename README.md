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

### Your data is real & persistent
- **Tasks are yours to operate** — create, edit, prioritize, complete, add
  subtasks, set due dates and projects. Everything **persists** across reloads
  (localStorage today; swap for a DB/API without touching the UI).
- **Full task editor drawer** — click any task anywhere (Dashboard, Tasks, My
  Work, Projects, ⌘K) to edit it in place.
- **Quick Add creates real tasks** with lightweight natural-language parsing
  (say "urgent" → Critical, "tomorrow" → due date).

### Connected — one window for the business
- **Outlook (Microsoft 365)** — real email in your Inbox and calendar events in
  your Calendar, via Microsoft Graph (app-only). Lights up when credentials are set.
- **Shopify** — live shop, recent orders and sales snapshot on Reports.
- **Polar Analytics** — your e-commerce metrics alongside Shopify.
- **Weather** — live via Open-Meteo (no key needed).
- Every integration **fails soft**: no credentials → the view keeps working with
  your workspace data, never an error.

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
cp .env.example .env.local   # optional — fill in any integration credentials
npm run dev                  # http://localhost:3000  (redirects to /dashboard)
npm run build                # production build
```

## ☁️ Deploy (2-minute live preview on phone/tablet)

Nucleus is a zero-config Next.js app — deploy it straight from this branch:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/rajat93m/Rajat/tree/claude/ai-business-os-design-wqq0zc)

**Or manually:**
1. Go to [vercel.com/new](https://vercel.com/new) and import `rajat93m/Rajat`.
2. Select the branch `claude/ai-business-os-design-wqq0zc`.
3. Click **Deploy** — Next.js is auto-detected, no configuration needed.
4. (Optional) add integration credentials from `.env.example` under
   **Project → Settings → Environment Variables**.

You'll get a shareable `*.vercel.app` URL that works on any device. The live
weather widget starts returning real data immediately once deployed.

## 🔌 Integrations

The integration layer is real and extensible:

- **`lib/integrations/registry.ts`** — a typed provider catalog. Each entry
  declares its auth type (`oauth2` / `api_key` / `none`), required env vars,
  scopes and capabilities. Add a provider here and it appears everywhere.
- **`GET /api/integrations`** — reports each provider's **live** connection
  status, derived from which credentials are present in the environment (never
  exposing secret values).
- **`GET /api/integrations/[id]/connect`** — starts the flow: OAuth providers
  302-redirect to their authorize URL; unconfigured ones return the exact env
  vars to set.
- **`GET /api/weather`** — a fully-working reference integration (Open-Meteo,
  no key) that powers the dashboard widget, with graceful fallback.
- **Settings → Integrations** reads this API and reflects reality.

Set the relevant vars from `.env.example` to connect Google, Microsoft 365,
Slack, Shopify, HubSpot, GitHub, FedEx, OpenAI or Claude.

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
