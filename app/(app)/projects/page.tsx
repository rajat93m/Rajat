"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  FolderKanban,
  LayoutGrid,
  List,
  Table2,
  Plus,
  Calendar,
  Wallet,
} from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress, Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/misc";
import { AvatarStack } from "@/components/ui/avatar";
import {
  ProjectStatusBadge,
  HealthBadge,
  PriorityFlag,
} from "@/components/shared/status";
import { projects, personById } from "@/lib/data";
import { formatCurrency, cn } from "@/lib/utils";
import type { ProjectStatus } from "@/lib/types";
import { useApp } from "@/components/app-store";

const COLUMNS: { status: ProjectStatus; label: string }[] = [
  { status: "planning", label: "Planning" },
  { status: "active", label: "Active" },
  { status: "on_hold", label: "On Hold" },
  { status: "completed", label: "Completed" },
];

export default function ProjectsPage() {
  const { openQuickAdd } = useApp();

  return (
    <div className="space-y-5">
      <PageHeader
        title="Projects"
        description="Every project is a miniature operating system."
        icon={FolderKanban}
        actions={
          <Button size="sm" className="gap-1.5" onClick={() => openQuickAdd("project")}>
            <Plus className="h-4 w-4" /> New Project
          </Button>
        }
      />

      <Tabs defaultValue="board">
        <TabsList>
          <TabsTrigger value="board">
            <LayoutGrid className="h-4 w-4" /> Board
          </TabsTrigger>
          <TabsTrigger value="list">
            <List className="h-4 w-4" /> List
          </TabsTrigger>
          <TabsTrigger value="table">
            <Table2 className="h-4 w-4" /> Table
          </TabsTrigger>
        </TabsList>

        {/* Board */}
        <TabsContent value="board" className="mt-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {COLUMNS.map((col) => {
              const items = projects.filter((p) => p.status === col.status);
              return (
                <div key={col.status} className="space-y-3">
                  <div className="flex items-center justify-between px-1">
                    <span className="text-sm font-medium">{col.label}</span>
                    <span className="rounded-full bg-secondary px-2 py-0.5 text-xs text-muted-foreground">
                      {items.length}
                    </span>
                  </div>
                  <div className="space-y-3">
                    {items.map((p, i) => (
                      <motion.div
                        key={p.id}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.04 }}
                      >
                        <Link href={`/projects/${p.id}`}>
                          <Card className="group cursor-pointer transition-all hover:border-primary/40 hover:shadow-md">
                            <CardContent className="p-4">
                              <div className="flex items-center gap-2">
                                <span
                                  className="h-2.5 w-2.5 rounded-full"
                                  style={{ background: p.color }}
                                />
                                <span className="text-xs font-medium text-muted-foreground">
                                  {p.key}
                                </span>
                                <div className="ml-auto">
                                  <PriorityFlag priority={p.priority} showLabel={false} />
                                </div>
                              </div>
                              <h3 className="mt-2 font-semibold leading-snug group-hover:text-primary">
                                {p.name}
                              </h3>
                              <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">
                                {p.description}
                              </p>
                              <div className="mt-3 flex items-center gap-2">
                                <Progress value={p.progress} className="h-1.5 flex-1" />
                                <span className="text-xs text-muted-foreground">
                                  {p.progress}%
                                </span>
                              </div>
                              <div className="mt-3 flex items-center justify-between">
                                <HealthBadge health={p.health} />
                                <AvatarStack
                                  names={p.memberIds.map((id) => personById(id).name)}
                                  size="xs"
                                  max={3}
                                />
                              </div>
                            </CardContent>
                          </Card>
                        </Link>
                      </motion.div>
                    ))}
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
              {projects.map((p) => (
                <Link
                  key={p.id}
                  href={`/projects/${p.id}`}
                  className="flex flex-wrap items-center gap-4 px-4 py-3.5 transition-colors hover:bg-secondary/40"
                >
                  <span className="h-2.5 w-2.5 rounded-full" style={{ background: p.color }} />
                  <div className="min-w-0 flex-1">
                    <p className="font-medium">{p.name}</p>
                    <p className="truncate text-xs text-muted-foreground">
                      {p.description}
                    </p>
                  </div>
                  <ProjectStatusBadge status={p.status} />
                  <HealthBadge health={p.health} />
                  <div className="flex w-28 items-center gap-2">
                    <Progress value={p.progress} className="h-1.5" />
                    <span className="text-xs text-muted-foreground">{p.progress}%</span>
                  </div>
                  <AvatarStack
                    names={p.memberIds.map((id) => personById(id).name)}
                    size="xs"
                    max={3}
                  />
                </Link>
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
                    <th className="px-4 py-3 font-medium">Project</th>
                    <th className="px-4 py-3 font-medium">Status</th>
                    <th className="px-4 py-3 font-medium">Health</th>
                    <th className="px-4 py-3 font-medium">Lead</th>
                    <th className="px-4 py-3 font-medium">Due</th>
                    <th className="px-4 py-3 font-medium">Budget</th>
                    <th className="px-4 py-3 font-medium">Progress</th>
                  </tr>
                </thead>
                <tbody>
                  {projects.map((p) => (
                    <tr
                      key={p.id}
                      className="border-b border-border/60 transition-colors hover:bg-secondary/30"
                    >
                      <td className="px-4 py-3">
                        <Link href={`/projects/${p.id}`} className="flex items-center gap-2 font-medium hover:text-primary">
                          <span className="h-2 w-2 rounded-full" style={{ background: p.color }} />
                          {p.name}
                        </Link>
                      </td>
                      <td className="px-4 py-3"><ProjectStatusBadge status={p.status} /></td>
                      <td className="px-4 py-3"><HealthBadge health={p.health} /></td>
                      <td className="px-4 py-3 text-muted-foreground">
                        {personById(p.leadId).name}
                      </td>
                      <td className="px-4 py-3 text-muted-foreground">
                        {new Date(p.dueDate).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                        })}
                      </td>
                      <td className="px-4 py-3 text-muted-foreground">
                        {Math.round((p.budgetSpent / p.budget) * 100)}%
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex w-24 items-center gap-2">
                          <Progress value={p.progress} className="h-1.5" />
                          <span className="text-xs text-muted-foreground">{p.progress}%</span>
                        </div>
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
