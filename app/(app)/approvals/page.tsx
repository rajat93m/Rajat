"use client";

import * as React from "react";
import { BadgeCheck, Check, X, Clock } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/misc";
import { Avatar } from "@/components/ui/avatar";
import { approvals as seed, personById } from "@/lib/data";
import { formatCurrency, cn } from "@/lib/utils";
import type { Approval } from "@/lib/types";

const categoryStyle: Record<Approval["category"], string> = {
  budget: "bg-primary/15 text-primary",
  purchase: "bg-blue-500/15 text-blue-400",
  travel: "bg-emerald-500/15 text-emerald-400",
  hiring: "bg-purple-500/15 text-purple-400",
  campaign: "bg-orange-500/15 text-orange-400",
  invoice: "bg-amber-500/15 text-amber-400",
  finance: "bg-cyan-500/15 text-cyan-400",
};

export default function ApprovalsPage() {
  const [items, setItems] = React.useState(seed);
  const setStatus = (id: string, status: Approval["status"]) =>
    setItems((prev) => prev.map((a) => (a.id === id ? { ...a, status } : a)));

  const pending = items.filter((a) => a.status === "pending");
  const approved = items.filter((a) => a.status === "approved");
  const rejected = items.filter((a) => a.status === "rejected");

  return (
    <div className="space-y-5">
      <PageHeader
        title="Approvals"
        description="Budgets, purchases, hiring, travel and invoices — one workflow."
        icon={BadgeCheck}
      />

      <Tabs defaultValue="pending">
        <TabsList>
          <TabsTrigger value="pending">
            Pending <span className="ml-1 rounded-full bg-primary/15 px-1.5 text-[10px] text-primary">{pending.length}</span>
          </TabsTrigger>
          <TabsTrigger value="approved">Approved</TabsTrigger>
          <TabsTrigger value="rejected">Rejected</TabsTrigger>
        </TabsList>

        <TabsContent value="pending" className="mt-4 space-y-3">
          {pending.length ? (
            pending.map((a) => <ApprovalCard key={a.id} a={a} onAction={setStatus} actionable />)
          ) : (
            <Empty>All caught up — no approvals pending.</Empty>
          )}
        </TabsContent>
        <TabsContent value="approved" className="mt-4 space-y-3">
          {approved.map((a) => <ApprovalCard key={a.id} a={a} onAction={setStatus} />)}
        </TabsContent>
        <TabsContent value="rejected" className="mt-4 space-y-3">
          {rejected.map((a) => <ApprovalCard key={a.id} a={a} onAction={setStatus} />)}
        </TabsContent>
      </Tabs>
    </div>
  );
}

function ApprovalCard({
  a,
  onAction,
  actionable,
}: {
  a: Approval;
  onAction: (id: string, s: Approval["status"]) => void;
  actionable?: boolean;
}) {
  const requester = personById(a.requestedById);
  return (
    <Card className={cn(a.status === "pending" && "border-primary/20")}>
      <CardContent className="flex flex-wrap items-center gap-4 p-4">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className={cn("rounded-full px-2 py-0.5 text-[10px] font-medium capitalize", categoryStyle[a.category])}>
              {a.category}
            </span>
            <p className="font-medium">{a.title}</p>
            {a.status === "approved" && <span className="text-xs text-success">✓ Approved</span>}
            {a.status === "rejected" && <span className="text-xs text-destructive">✕ Rejected</span>}
          </div>
          <p className="mt-1 text-sm text-muted-foreground">{a.description}</p>
          <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
            <Avatar name={requester.name} size="xs" />
            {requester.name}
            {a.dueBy && (
              <span className="flex items-center gap-1">
                · <Clock className="h-3 w-3" /> due{" "}
                {new Date(a.dueBy).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
              </span>
            )}
          </div>
        </div>

        {a.amount && (
          <div className="text-right">
            <p className="text-lg font-semibold">{formatCurrency(a.amount)}</p>
          </div>
        )}

        {actionable && (
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="gap-1.5" onClick={() => onAction(a.id, "rejected")}>
              <X className="h-4 w-4" /> Reject
            </Button>
            <Button size="sm" className="gap-1.5" onClick={() => onAction(a.id, "approved")}>
              <Check className="h-4 w-4" /> Approve
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function Empty({ children }: { children: React.ReactNode }) {
  return (
    <Card>
      <CardContent className="p-8 text-center text-sm text-muted-foreground">{children}</CardContent>
    </Card>
  );
}
