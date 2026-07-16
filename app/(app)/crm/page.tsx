"use client";

import * as React from "react";
import { Contact, Plus, TrendingUp } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/misc";
import { Avatar } from "@/components/ui/avatar";
import { companies, personById } from "@/lib/data";
import { formatCurrency, compactNumber, cn } from "@/lib/utils";
import type { Company } from "@/lib/types";

const STAGES: { key: Company["stage"]; label: string }[] = [
  { key: "lead", label: "Lead" },
  { key: "qualified", label: "Qualified" },
  { key: "proposal", label: "Proposal" },
  { key: "negotiation", label: "Negotiation" },
  { key: "won", label: "Won" },
];

const healthStyle = {
  healthy: "text-success",
  watch: "text-amber-400",
  at_risk: "text-destructive",
};

const typeStyle: Record<Company["type"], string> = {
  customer: "bg-blue-500/15 text-blue-400",
  dealer: "bg-purple-500/15 text-purple-400",
  distributor: "bg-emerald-500/15 text-emerald-400",
  supplier: "bg-amber-500/15 text-amber-400",
  partner: "bg-primary/15 text-primary",
  lead: "bg-zinc-500/15 text-zinc-400",
};

export default function CrmPage() {
  const pipelineValue = companies
    .filter((c) => c.stage !== "won" && c.stage !== "lost")
    .reduce((s, c) => s + c.value, 0);
  const wonValue = companies.filter((c) => c.stage === "won").reduce((s, c) => s + c.value, 0);

  return (
    <div className="space-y-5">
      <PageHeader
        title="CRM"
        description="Companies, contacts, pipeline and every interaction."
        icon={Contact}
        actions={
          <Button size="sm" className="gap-1.5"><Plus className="h-4 w-4" /> Add Company</Button>
        }
      />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Stat label="Pipeline Value" value={formatCurrency(pipelineValue)} sub="open deals" />
        <Stat label="Won (YTD)" value={formatCurrency(wonValue)} sub="closed" accent />
        <Stat label="Accounts" value={String(companies.length)} sub="total" />
        <Stat label="Win Rate" value="64%" sub="+6% QoQ" accent />
      </div>

      <Tabs defaultValue="pipeline">
        <TabsList>
          <TabsTrigger value="pipeline">Pipeline</TabsTrigger>
          <TabsTrigger value="accounts">Accounts</TabsTrigger>
        </TabsList>

        <TabsContent value="pipeline" className="mt-4">
          <div className="no-scrollbar flex gap-4 overflow-x-auto pb-2">
            {STAGES.map((stage) => {
              const items = companies.filter((c) => c.stage === stage.key);
              const total = items.reduce((s, c) => s + c.value, 0);
              return (
                <div key={stage.key} className="w-[260px] shrink-0">
                  <div className="mb-3 flex items-center justify-between px-1">
                    <span className="text-sm font-medium">{stage.label}</span>
                    <span className="text-xs text-muted-foreground">
                      ${compactNumber(total).replace("$", "")}
                    </span>
                  </div>
                  <div className="space-y-2.5">
                    {items.map((c) => (
                      <Card key={c.id} className="cursor-pointer transition-all hover:border-primary/40">
                        <CardContent className="p-3.5">
                          <div className="flex items-center justify-between">
                            <span className={cn("rounded-full px-2 py-0.5 text-[10px] font-medium capitalize", typeStyle[c.type])}>
                              {c.type}
                            </span>
                            <span className={cn("text-xs font-medium", healthStyle[c.health])}>●</span>
                          </div>
                          <p className="mt-2 font-medium">{c.name}</p>
                          <p className="text-xs text-muted-foreground">{c.industry} · {c.region}</p>
                          <div className="mt-2.5 flex items-center justify-between">
                            <span className="text-sm font-semibold">{formatCurrency(c.value)}</span>
                            <Avatar name={personById(c.ownerId).name} size="xs" />
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </TabsContent>

        <TabsContent value="accounts" className="mt-4">
          <Card>
            <CardContent className="overflow-x-auto p-0">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border text-left text-xs text-muted-foreground">
                    <th className="px-4 py-3 font-medium">Company</th>
                    <th className="px-4 py-3 font-medium">Type</th>
                    <th className="px-4 py-3 font-medium">Region</th>
                    <th className="px-4 py-3 font-medium">Value</th>
                    <th className="px-4 py-3 font-medium">Stage</th>
                    <th className="px-4 py-3 font-medium">Owner</th>
                    <th className="px-4 py-3 font-medium">Health</th>
                  </tr>
                </thead>
                <tbody>
                  {companies.map((c) => (
                    <tr key={c.id} className="border-b border-border/60 hover:bg-secondary/30">
                      <td className="px-4 py-3 font-medium">{c.name}</td>
                      <td className="px-4 py-3">
                        <span className={cn("rounded-full px-2 py-0.5 text-xs capitalize", typeStyle[c.type])}>{c.type}</span>
                      </td>
                      <td className="px-4 py-3 text-muted-foreground">{c.region}</td>
                      <td className="px-4 py-3 font-medium">{formatCurrency(c.value)}</td>
                      <td className="px-4 py-3 capitalize text-muted-foreground">{c.stage}</td>
                      <td className="px-4 py-3 text-muted-foreground">{personById(c.ownerId).name}</td>
                      <td className={cn("px-4 py-3 capitalize", healthStyle[c.health])}>{c.health.replace("_", " ")}</td>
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

function Stat({ label, value, sub, accent }: { label: string; value: string; sub: string; accent?: boolean }) {
  return (
    <Card>
      <CardContent className="p-4">
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className={cn("mt-1 text-2xl font-semibold", accent && "text-success")}>{value}</p>
        <p className="mt-0.5 text-xs text-muted-foreground">{sub}</p>
      </CardContent>
    </Card>
  );
}
