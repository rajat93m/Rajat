"use client";

import * as React from "react";
import type {
  AccountInfo,
  PublicClientApplication as PCA,
} from "@azure/msal-browser";

// ---------------------------------------------------------------------------
// Outlook / Microsoft 365 — client-side "Sign in with Microsoft".
//
// Uses MSAL in the browser as a public client (SPA) — no secret, no server
// token storage. You sign in with your own account and consent to read only
// your mail and calendar. Configure with a single public env var:
//
//   NEXT_PUBLIC_MS_CLIENT_ID   — Azure app (SPA) Application (client) ID
//   NEXT_PUBLIC_MS_TENANT_ID   — Directory (tenant) ID  (optional; defaults to
//                                "organizations" for any work/school account)
//
// When the client ID is absent, the UI shows a setup prompt instead of breaking.
// ---------------------------------------------------------------------------

const CLIENT_ID = process.env.NEXT_PUBLIC_MS_CLIENT_ID ?? "";
// Default to "organizations" so a MULTI-TENANT app (registered in any tenant you
// control) accepts work/school accounts — including @zafco.com — without the
// app having to live in the Zafco tenant.
const TENANT = process.env.NEXT_PUBLIC_MS_TENANT_ID || "organizations";

// Sign-in asks for the minimum (least likely to require admin consent).
export const LOGIN_SCOPES = ["User.Read"];
// Mail/calendar are requested separately, only when those tabs are opened
// (incremental consent) — so a data-permission wall never blocks login itself.
export const DATA_SCOPES = ["Mail.Read", "Calendars.Read"];

interface OutlookState {
  configured: boolean;
  ready: boolean;
  account: AccountInfo | null;
  signIn: () => Promise<void>;
  signOut: () => Promise<void>;
  getToken: (scopes?: string[]) => Promise<string | null>;
}

const OutlookContext = React.createContext<OutlookState | null>(null);

export function useOutlook() {
  const ctx = React.useContext(OutlookContext);
  if (!ctx) throw new Error("useOutlook must be used within OutlookProvider");
  return ctx;
}

export function OutlookProvider({ children }: { children: React.ReactNode }) {
  const pcaRef = React.useRef<PCA | null>(null);
  const [ready, setReady] = React.useState(false);
  const [account, setAccount] = React.useState<AccountInfo | null>(null);

  React.useEffect(() => {
    if (!CLIENT_ID) return;
    let cancelled = false;
    (async () => {
      const { PublicClientApplication } = await import("@azure/msal-browser");
      const pca = new PublicClientApplication({
        auth: {
          clientId: CLIENT_ID,
          authority: `https://login.microsoftonline.com/${TENANT}`,
          redirectUri:
            typeof window !== "undefined" ? window.location.origin : undefined,
        },
        cache: { cacheLocation: "localStorage" },
      });
      await pca.initialize();
      if (cancelled) return;
      pcaRef.current = pca;
      const existing = pca.getAllAccounts();
      if (existing.length) {
        pca.setActiveAccount(existing[0]);
        setAccount(existing[0]);
      }
      setReady(true);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const signIn = React.useCallback(async () => {
    const pca = pcaRef.current;
    if (!pca) return;
    const result = await pca.loginPopup({ scopes: LOGIN_SCOPES });
    if (result.account) {
      pca.setActiveAccount(result.account);
      setAccount(result.account);
    }
  }, []);

  const signOut = React.useCallback(async () => {
    const pca = pcaRef.current;
    if (!pca || !account) {
      setAccount(null);
      return;
    }
    await pca.clearCache();
    setAccount(null);
  }, [account]);

  const getToken = React.useCallback(
    async (scopes: string[] = DATA_SCOPES): Promise<string | null> => {
      const pca = pcaRef.current;
      if (!pca || !account) return null;
      try {
        const res = await pca.acquireTokenSilent({ account, scopes });
        return res.accessToken;
      } catch {
        try {
          const res = await pca.acquireTokenPopup({ scopes });
          return res.accessToken;
        } catch {
          return null;
        }
      }
    },
    [account]
  );

  const value: OutlookState = {
    configured: Boolean(CLIENT_ID),
    ready,
    account,
    signIn,
    signOut,
    getToken,
  };

  return (
    <OutlookContext.Provider value={value}>{children}</OutlookContext.Provider>
  );
}

/** Fetch a Microsoft Graph endpoint with a bearer token. */
export async function graphGet<T>(token: string, path: string): Promise<T | null> {
  try {
    const res = await fetch(`https://graph.microsoft.com/v1.0${path}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}
