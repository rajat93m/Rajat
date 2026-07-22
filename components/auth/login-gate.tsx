"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Loader2, ShieldCheck } from "lucide-react";
import { useOutlook } from "@/components/integrations/outlook";

// ---------------------------------------------------------------------------
// App-level Microsoft SSO gate.
//
// When Microsoft sign-in is configured (NEXT_PUBLIC_MS_CLIENT_ID set), the whole
// app sits behind "Sign in with Microsoft" — the same session that powers
// Outlook mail/calendar also authenticates access to Nucleus.
//
// When it is NOT configured, the gate is a no-op so you're never locked out
// before the Azure app registration exists.
// ---------------------------------------------------------------------------
export function LoginGate({ children }: { children: React.ReactNode }) {
  const { configured, ready, account } = useOutlook();

  // Not configured → app stays open (local tasks/notes still work).
  if (!configured) return <>{children}</>;

  // MSAL still initializing.
  if (!ready) {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
      </div>
    );
  }

  // Configured + initialized but not signed in → show the login screen.
  if (!account) return <LoginScreen />;

  return <>{children}</>;
}

export function LoginScreen() {
  const { configured, signIn } = useOutlook();
  const [busy, setBusy] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const handle = async () => {
    if (!configured) {
      setError(
        "Microsoft sign-in isn't connected yet. Add your Azure app's Client ID (NEXT_PUBLIC_MS_CLIENT_ID) to finish setup."
      );
      return;
    }
    setBusy(true);
    setError(null);
    try {
      await signIn();
    } catch {
      setError("Sign-in was cancelled or blocked. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="relative flex h-screen items-center justify-center overflow-hidden bg-background px-4">
      <div className="bg-grid absolute inset-0 opacity-[0.35]" />
      <div
        className="absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full opacity-30 blur-3xl"
        style={{ background: "radial-gradient(circle, hsl(var(--primary)), transparent 70%)" }}
      />
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="relative w-full max-w-sm rounded-2xl border border-border bg-card/80 p-8 text-center shadow-2xl backdrop-blur-xl"
      >
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-fuchsia-500 text-xl font-bold text-white shadow-lg shadow-primary/30">
          N
        </div>
        <h1 className="text-xl font-semibold tracking-tight">Welcome to Nucleus</h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Your operating system for the day-to-day. Sign in to continue.
        </p>

        <button
          onClick={handle}
          disabled={busy}
          className="mt-6 flex w-full items-center justify-center gap-2.5 rounded-xl border border-border bg-background px-4 py-3 text-sm font-medium transition-colors hover:bg-secondary/60 disabled:opacity-60"
        >
          {busy ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <MicrosoftLogo />
          )}
          Sign in with Microsoft
        </button>

        {error && <p className="mt-3 text-xs text-destructive">{error}</p>}

        <p className="mt-5 flex items-center justify-center gap-1.5 text-[11px] text-muted-foreground">
          <ShieldCheck className="h-3.5 w-3.5" />
          Secured by your organization&apos;s Microsoft account
        </p>
      </motion.div>
    </div>
  );
}

function MicrosoftLogo() {
  return (
    <svg width="16" height="16" viewBox="0 0 23 23" aria-hidden>
      <path fill="#f35325" d="M1 1h10v10H1z" />
      <path fill="#81bc06" d="M12 1h10v10H12z" />
      <path fill="#05a6f0" d="M1 12h10v10H1z" />
      <path fill="#ffba08" d="M12 12h10v10H12z" />
    </svg>
  );
}
