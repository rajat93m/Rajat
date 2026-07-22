"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Loader2, ShieldCheck, Mail, Lock } from "lucide-react";
import { useOutlook } from "@/components/integrations/outlook";

// ---------------------------------------------------------------------------
// App login gate.
//
// The gate turns ON when a login method is configured — either Microsoft
// (NEXT_PUBLIC_MS_CLIENT_ID) or email/password (APP_PASSWORD). Access is granted
// by a valid password session (httpOnly cookie) OR a Microsoft sign-in. When
// nothing is configured the gate is a no-op, so you're never locked out.
// ---------------------------------------------------------------------------

interface SessionInfo {
  gateEnabled: boolean;
  authed: boolean;
}

export function LoginGate({ children }: { children: React.ReactNode }) {
  const { account } = useOutlook();
  const [session, setSession] = React.useState<SessionInfo | null>(null);

  React.useEffect(() => {
    fetch("/api/auth/session")
      .then((r) => r.json())
      .then((d) =>
        setSession({
          gateEnabled: Boolean(d.microsoftConfigured || d.passwordConfigured),
          authed: Boolean(d.authed),
        })
      )
      .catch(() => setSession({ gateEnabled: false, authed: false }));
  }, []);

  if (!session) {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (!session.gateEnabled) return <>{children}</>;

  const allowed = session.authed || Boolean(account);
  if (!allowed) return <LoginScreen />;

  return <>{children}</>;
}

export function LoginScreen() {
  const { configured, signIn } = useOutlook();
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [busy, setBusy] = React.useState<null | "ms" | "pw">(null);
  const [error, setError] = React.useState<string | null>(null);

  const withMicrosoft = async () => {
    setError(null);
    if (!configured) {
      setError(
        "Microsoft sign-in isn't connected yet — add your Azure app Client ID (NEXT_PUBLIC_MS_CLIENT_ID)."
      );
      return;
    }
    setBusy("ms");
    try {
      await signIn();
    } catch {
      setError("Microsoft sign-in was cancelled or blocked.");
    } finally {
      setBusy(null);
    }
  };

  const withPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setBusy("pw");
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        window.location.href = "/dashboard";
      } else {
        setError(data.error ?? "Sign-in failed.");
        setBusy(null);
      }
    } catch {
      setError("Something went wrong. Please try again.");
      setBusy(null);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-4 py-10">
      <div className="bg-grid absolute inset-0 opacity-[0.35]" />
      <div
        className="absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full opacity-30 blur-3xl"
        style={{ background: "radial-gradient(circle, hsl(var(--primary)), transparent 70%)" }}
      />
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="relative w-full max-w-sm rounded-2xl border border-border bg-card/85 p-8 shadow-2xl backdrop-blur-xl"
      >
        <div className="mb-6 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-fuchsia-500 text-xl font-bold text-white shadow-lg shadow-primary/30">
            N
          </div>
          <h1 className="text-xl font-semibold tracking-tight">Sign in to continue</h1>
          <p className="mt-1 text-sm text-muted-foreground">Welcome back to Nucleus</p>
        </div>

        {/* Continue with Microsoft */}
        <button
          onClick={withMicrosoft}
          disabled={busy !== null}
          className="flex w-full items-center justify-center gap-2.5 rounded-xl border border-border bg-background px-4 py-3 text-sm font-medium transition-colors hover:bg-secondary/60 disabled:opacity-60"
        >
          {busy === "ms" ? <Loader2 className="h-4 w-4 animate-spin" /> : <MicrosoftLogo />}
          Continue with Microsoft
        </button>

        {/* OR divider */}
        <div className="my-5 flex items-center gap-3">
          <span className="h-px flex-1 bg-border" />
          <span className="text-xs font-medium text-muted-foreground">OR</span>
          <span className="h-px flex-1 bg-border" />
        </div>

        {/* Email + password */}
        <form onSubmit={withPassword} className="space-y-3">
          <div>
            <label className="mb-1.5 block text-sm font-medium">Email</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                autoComplete="email"
                className="h-11 w-full rounded-xl border border-input bg-background pl-9 pr-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
            </div>
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                autoComplete="current-password"
                className="h-11 w-full rounded-xl border border-input bg-background pl-9 pr-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
            </div>
          </div>

          {error && <p className="text-xs text-destructive">{error}</p>}

          <button
            type="submit"
            disabled={busy !== null || !password}
            className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-primary text-sm font-medium text-primary-foreground transition-all hover:brightness-110 disabled:opacity-50"
          >
            {busy === "pw" ? <Loader2 className="h-4 w-4 animate-spin" /> : "Sign in"}
          </button>
        </form>

        <p className="mt-5 flex items-center justify-center gap-1.5 text-[11px] text-muted-foreground">
          <ShieldCheck className="h-3.5 w-3.5" />
          Secured sign-in for your Nucleus workspace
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
