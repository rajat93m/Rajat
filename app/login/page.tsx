"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useOutlook } from "@/components/integrations/outlook";
import { LoginScreen } from "@/components/auth/login-gate";

// Standalone, always-visible Microsoft login page.
// - Signed in  → shows a "continue to app" card.
// - Otherwise  → shows the branded "Sign in with Microsoft" screen (which
//   itself explains if the Client ID hasn't been configured yet).
export default function LoginPage() {
  const { account } = useOutlook();

  if (account) {
    return (
      <div className="flex h-screen items-center justify-center bg-background px-4">
        <div className="w-full max-w-sm rounded-2xl border border-border bg-card/80 p-8 text-center shadow-2xl">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-fuchsia-500 text-xl font-bold text-white shadow-lg shadow-primary/30">
            N
          </div>
          <h1 className="text-xl font-semibold tracking-tight">
            Signed in as {account.name ?? account.username}
          </h1>
          <p className="mt-1.5 text-sm text-muted-foreground">You&apos;re all set.</p>
          <Link
            href="/dashboard"
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-medium text-primary-foreground transition-all hover:brightness-110"
          >
            Continue to Nucleus <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    );
  }

  return <LoginScreen />;
}
