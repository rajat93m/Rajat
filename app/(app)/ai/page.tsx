"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Sparkles, Send, ArrowUp, Bot, User } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface Msg {
  role: "user" | "ai";
  text: string;
}

const SUGGESTIONS = [
  "What should I work on today?",
  "Summarize Project Armstrong",
  "What is overdue?",
  "Draft a follow-up email to FedEx",
  "Analyze my team's workload",
  "Create a weekly executive report",
  "Identify project risks",
  "Predict delays across projects",
];

// Canned, context-aware responses to demonstrate the experience.
const RESPONSES: Record<string, string> = {
  today:
    "Here's your focus for today:\n\n1. **Finish the FedEx liability clause** — it's the only blocker to signing tomorrow (critical).\n2. **Approve the Tire Streets marketing budget** — it's blocking 4 people.\n3. **Follow up with Finance** on the Q3 forecast.\n\nEstimated workload: ~6.5 hours. You also have 2 meetings: FedEx terms (2pm) and Armstrong review (4:30pm).",
  armstrong:
    "**Armstrong Race Program** is 62% complete and trending **at-risk**.\n\n• The launch campaign milestone is 3 days from due, with creative approvals pending your sign-off.\n• Budget is 69% consumed ($331K of $480K) with 2 milestones left.\n• Key risk: manufacturing slippage on launch SKUs (mitigated with a backup supplier).\n\n**Recommendation:** approve the launch creative today and confirm the manufacturing backup plan to hold the race-weekend timeline.",
  overdue:
    "You have **1 overdue task**:\n\n• *Re-baseline ERP inventory migration timeline* (Critical) — due yesterday. This blocks the October ERP cutover. I'd suggest scheduling the re-baseline workshop with Omar today.",
  email:
    "Here's a draft follow-up to FedEx:\n\n> Subject: FedEx Master Agreement — final step\n>\n> Hi team, thank you for the productive session. We've aligned on all commercial and legal terms; the only remaining item is the liability cap, which our counsel is resolving today. We're ready to sign tomorrow as planned. I'll send the final packet by end of day.\n\nWant me to refine the tone or add the signing logistics?",
  workload:
    "**Team workload analysis:**\n\n• Omar (Engineering) is at **92%** — overloaded, driving the ERP program.\n• Marcus (Finance) at 88% and Amelia (Marketing) at 74%.\n• Priya (HR) at 58% has spare capacity.\n\n**Recommendation:** shift the ERP documentation task from Omar to a contractor, and delegate the weekly leadership update to free ~6 hours of your own time.",
  report:
    "**Weekly Executive Summary (draft):**\n\n• **Revenue:** $6.3M in July, 17% above target.\n• **FedEx:** contract closing tomorrow (+$1.2M committed).\n• **Armstrong:** at-risk on creative approvals — decision needed today.\n• **ERP:** off-track, inventory migration slipped 14 days; re-baseline this week.\n• **Tire Streets:** budget pending approval, blocking September launch.\n\nShall I format this as a shareable document?",
  risk:
    "**Top risks across the portfolio:**\n\n1. 🔴 ERP inventory migration delayed 2 weeks — threatens October cutover.\n2. 🟠 Armstrong creative approvals behind schedule — impacts launch.\n3. 🟠 Gulf Auto Distributors deal cooling — last contact 5 days ago.\n\nWant me to draft mitigation plans for each?",
  default:
    "I can help you run your entire business from here. I have context on your projects, tasks, meetings, people, CRM and finances. Try asking me to summarize a project, draft an email, analyze workload, or generate a report.",
};

function respond(q: string): string {
  const s = q.toLowerCase();
  if (s.includes("today") || s.includes("work on")) return RESPONSES.today;
  if (s.includes("armstrong")) return RESPONSES.armstrong;
  if (s.includes("overdue")) return RESPONSES.overdue;
  if (s.includes("email")) return RESPONSES.email;
  if (s.includes("workload") || s.includes("team")) return RESPONSES.workload;
  if (s.includes("report") || s.includes("summary") || s.includes("executive")) return RESPONSES.report;
  if (s.includes("risk") || s.includes("delay")) return RESPONSES.risk;
  return RESPONSES.default;
}

export default function AiPage() {
  const [messages, setMessages] = React.useState<Msg[]>([]);
  const [input, setInput] = React.useState("");
  const [thinking, setThinking] = React.useState(false);
  const endRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, thinking]);

  const send = (text: string) => {
    if (!text.trim()) return;
    setMessages((m) => [...m, { role: "user", text }]);
    setInput("");
    setThinking(true);
    setTimeout(() => {
      setMessages((m) => [...m, { role: "ai", text: respond(text) }]);
      setThinking(false);
    }, 700);
  };

  return (
    <div className="mx-auto flex h-[calc(100vh-8rem)] max-w-3xl flex-col">
      {messages.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-fuchsia-500 shadow-lg shadow-primary/30">
            <Sparkles className="h-7 w-7 text-white" />
          </div>
          <h1 className="mt-4 text-2xl font-semibold tracking-tight">How can I help you run the business?</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Ask anything about your projects, tasks, people or finances.
          </p>
          <div className="mt-6 grid w-full max-w-xl grid-cols-1 gap-2 sm:grid-cols-2">
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                onClick={() => send(s)}
                className="rounded-xl border border-border bg-card px-3.5 py-2.5 text-left text-sm transition-colors hover:border-primary/40 hover:bg-secondary/40"
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="no-scrollbar flex-1 space-y-4 overflow-y-auto py-4">
          {messages.map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className={cn("flex gap-3", m.role === "user" && "flex-row-reverse")}
            >
              <div
                className={cn(
                  "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg",
                  m.role === "ai" ? "bg-primary/15 text-primary" : "bg-secondary"
                )}
              >
                {m.role === "ai" ? <Bot className="h-4 w-4" /> : <User className="h-4 w-4" />}
              </div>
              <div
                className={cn(
                  "max-w-[80%] whitespace-pre-wrap rounded-2xl px-4 py-2.5 text-sm leading-relaxed",
                  m.role === "ai"
                    ? "bg-card text-foreground"
                    : "bg-primary text-primary-foreground"
                )}
              >
                {m.text}
              </div>
            </motion.div>
          ))}
          {thinking && (
            <div className="flex gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/15 text-primary">
                <Bot className="h-4 w-4" />
              </div>
              <div className="flex items-center gap-1 rounded-2xl bg-card px-4 py-3">
                {[0, 1, 2].map((i) => (
                  <motion.span
                    key={i}
                    className="h-1.5 w-1.5 rounded-full bg-muted-foreground"
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                  />
                ))}
              </div>
            </div>
          )}
          <div ref={endRef} />
        </div>
      )}

      {/* Composer */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
        className="mt-2"
      >
        <div className="glass flex items-end gap-2 rounded-2xl border border-border p-2 shadow-lg focus-within:border-primary/40">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                send(input);
              }
            }}
            rows={1}
            placeholder="Ask AI anything…"
            className="max-h-32 flex-1 resize-none bg-transparent px-2 py-1.5 text-sm outline-none placeholder:text-muted-foreground"
          />
          <button
            type="submit"
            disabled={!input.trim()}
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground transition-all hover:brightness-110 disabled:opacity-40"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
        <p className="mt-1.5 text-center text-[11px] text-muted-foreground">
          Nucleus AI can see your workspace context · Responses are illustrative in this demo
        </p>
      </form>
    </div>
  );
}
