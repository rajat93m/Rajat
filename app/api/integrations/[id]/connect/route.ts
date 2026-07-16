import { NextResponse } from "next/server";
import { providerById, isConfigured } from "@/lib/integrations/registry";

// Begins a connect flow for a provider.
//  - oauth2 (configured): 302 redirect to the provider's authorize URL.
//  - oauth2 (not configured) / api_key: 400 with the exact env vars to set.
// The OAuth callback (app/api/integrations/[id]/callback) exchanges the code;
// token storage is intentionally left to the deployment's secret/session store.
export const dynamic = "force-dynamic";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const provider = providerById(id);
  if (!provider) {
    return NextResponse.json({ error: "Unknown provider" }, { status: 404 });
  }

  if (provider.auth === "none") {
    return NextResponse.json({ status: "ready", provider: provider.id });
  }

  if (provider.auth === "oauth2") {
    if (!isConfigured(provider) || !provider.authorizeUrl) {
      return NextResponse.json(
        {
          error: "Provider not configured",
          hint: `Set ${provider.envVars.join(", ")} in the environment, then retry.`,
          docsUrl: provider.docsUrl,
        },
        { status: 400 }
      );
    }
    const origin = new URL(request.url).origin;
    const clientIdVar = provider.envVars.find((v) => v.includes("CLIENT_ID"));
    const url = new URL(provider.authorizeUrl);
    url.searchParams.set("client_id", process.env[clientIdVar ?? ""] ?? "");
    url.searchParams.set(
      "redirect_uri",
      `${origin}/api/integrations/${provider.id}/callback`
    );
    url.searchParams.set("response_type", "code");
    url.searchParams.set("scope", (provider.scopes ?? []).join(" "));
    url.searchParams.set("access_type", "offline");
    return NextResponse.redirect(url.toString());
  }

  // api_key providers
  return NextResponse.json(
    {
      error: "API key required",
      hint: `Set ${provider.envVars.join(", ")} in the environment to connect ${provider.name}.`,
      docsUrl: provider.docsUrl,
    },
    { status: 400 }
  );
}
