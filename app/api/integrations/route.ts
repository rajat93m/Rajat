import { NextResponse } from "next/server";
import { providers, isConfigured } from "@/lib/integrations/registry";

// Returns the real connection status of every provider, derived from which
// credentials are present in the environment. The Settings > Integrations page
// consumes this so the UI reflects reality rather than a hardcoded list.
export const dynamic = "force-dynamic";

export async function GET() {
  const status = providers.map((p) => ({
    id: p.id,
    name: p.name,
    category: p.category,
    icon: p.icon,
    auth: p.auth,
    adapter: p.adapter,
    capabilities: p.capabilities,
    docsUrl: p.docsUrl,
    connected: isConfigured(p),
    // Which specific credentials are still missing (never expose values).
    missing:
      p.auth === "none"
        ? []
        : p.envVars.filter((v) => !process.env[v]),
  }));

  return NextResponse.json({
    providers: status,
    connectedCount: status.filter((s) => s.connected).length,
    total: status.length,
  });
}
