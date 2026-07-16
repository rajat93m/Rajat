// ---------------------------------------------------------------------------
// Integration registry — the single source of truth for connectors.
//
// Each provider declares how it authenticates and which env vars configure it.
// The API layer (app/api/integrations) reads this to report real connection
// status and to drive OAuth/API-key connect flows. Adding a new integration is
// a single entry here — no UI changes required.
// ---------------------------------------------------------------------------

export type AuthType = "oauth2" | "api_key" | "none";

export type IntegrationCategory =
  | "Productivity"
  | "Communication"
  | "Commerce"
  | "ERP"
  | "CRM"
  | "Marketing"
  | "Analytics"
  | "Logistics"
  | "Storage"
  | "Engineering"
  | "Automation"
  | "AI";

export interface ProviderCapability {
  /** e.g. "calendar.read", "orders.read" */
  scope: string;
  label: string;
}

export interface Provider {
  id: string;
  name: string;
  category: IntegrationCategory;
  icon: string;
  auth: AuthType;
  /** Env vars that, when present, mark this provider as configured/connected. */
  envVars: string[];
  /** OAuth authorize endpoint (for auth: "oauth2"). */
  authorizeUrl?: string;
  scopes?: string[];
  capabilities: ProviderCapability[];
  docsUrl: string;
  /** Whether Nucleus ships a working data adapter for this provider yet. */
  adapter: "live" | "planned";
}

export const providers: Provider[] = [
  {
    id: "open_meteo",
    name: "Weather (Open-Meteo)",
    category: "Analytics",
    icon: "🌤️",
    auth: "none",
    envVars: [],
    capabilities: [{ scope: "weather.read", label: "Current conditions & forecast" }],
    docsUrl: "https://open-meteo.com/en/docs",
    adapter: "live",
  },
  {
    id: "google",
    name: "Google Workspace",
    category: "Productivity",
    icon: "🟦",
    auth: "oauth2",
    envVars: ["GOOGLE_CLIENT_ID", "GOOGLE_CLIENT_SECRET"],
    authorizeUrl: "https://accounts.google.com/o/oauth2/v2/auth",
    scopes: [
      "https://www.googleapis.com/auth/calendar.readonly",
      "https://www.googleapis.com/auth/gmail.readonly",
      "https://www.googleapis.com/auth/drive.readonly",
    ],
    capabilities: [
      { scope: "calendar.read", label: "Calendar events" },
      { scope: "mail.read", label: "Email" },
      { scope: "drive.read", label: "Drive files" },
    ],
    docsUrl: "https://developers.google.com/workspace",
    adapter: "planned",
  },
  {
    id: "microsoft365",
    name: "Microsoft 365",
    category: "Productivity",
    icon: "🟧",
    auth: "oauth2",
    envVars: ["MS_CLIENT_ID", "MS_CLIENT_SECRET", "MS_TENANT_ID", "MS_USER_EMAIL"],
    authorizeUrl:
      "https://login.microsoftonline.com/common/oauth2/v2.0/authorize",
    scopes: ["Calendars.Read", "Mail.Read", "Files.Read.All", "User.Read"],
    capabilities: [
      { scope: "calendar.read", label: "Outlook calendar" },
      { scope: "mail.read", label: "Outlook mail" },
      { scope: "files.read", label: "SharePoint / OneDrive" },
    ],
    docsUrl: "https://learn.microsoft.com/en-us/graph/",
    adapter: "live",
  },
  {
    id: "slack",
    name: "Slack",
    category: "Communication",
    icon: "💬",
    auth: "oauth2",
    envVars: ["SLACK_CLIENT_ID", "SLACK_CLIENT_SECRET"],
    authorizeUrl: "https://slack.com/oauth/v2/authorize",
    scopes: ["channels:read", "chat:write", "users:read"],
    capabilities: [
      { scope: "messages.write", label: "Post messages" },
      { scope: "channels.read", label: "Read channels" },
    ],
    docsUrl: "https://api.slack.com/",
    adapter: "planned",
  },
  {
    id: "shopify",
    name: "Shopify",
    category: "Commerce",
    icon: "🛍️",
    auth: "api_key",
    envVars: ["SHOPIFY_SHOP", "SHOPIFY_ADMIN_TOKEN"],
    capabilities: [
      { scope: "orders.read", label: "Orders" },
      { scope: "products.read", label: "Products & inventory" },
      { scope: "customers.read", label: "Customers" },
    ],
    docsUrl: "https://shopify.dev/docs/api/admin",
    adapter: "live",
  },
  {
    id: "polar",
    name: "Polar Analytics",
    category: "Analytics",
    icon: "📊",
    auth: "api_key",
    envVars: ["POLAR_API_KEY", "POLAR_API_URL"],
    capabilities: [
      { scope: "metrics.read", label: "E-commerce metrics" },
    ],
    docsUrl: "https://www.polaranalytics.com/",
    adapter: "live",
  },
  {
    id: "hubspot",
    name: "HubSpot",
    category: "CRM",
    icon: "🧲",
    auth: "oauth2",
    envVars: ["HUBSPOT_CLIENT_ID", "HUBSPOT_CLIENT_SECRET"],
    authorizeUrl: "https://app.hubspot.com/oauth/authorize",
    scopes: ["crm.objects.contacts.read", "crm.objects.deals.read"],
    capabilities: [
      { scope: "contacts.read", label: "Contacts" },
      { scope: "deals.read", label: "Deals & pipeline" },
    ],
    docsUrl: "https://developers.hubspot.com/",
    adapter: "planned",
  },
  {
    id: "github",
    name: "GitHub",
    category: "Engineering",
    icon: "🐙",
    auth: "api_key",
    envVars: ["GITHUB_TOKEN"],
    capabilities: [
      { scope: "repos.read", label: "Repositories" },
      { scope: "issues.read", label: "Issues & PRs" },
    ],
    docsUrl: "https://docs.github.com/rest",
    adapter: "planned",
  },
  {
    id: "fedex",
    name: "FedEx",
    category: "Logistics",
    icon: "📦",
    auth: "api_key",
    envVars: ["FEDEX_API_KEY", "FEDEX_SECRET"],
    capabilities: [{ scope: "shipments.track", label: "Track shipments" }],
    docsUrl: "https://developer.fedex.com/",
    adapter: "planned",
  },
  {
    id: "openai",
    name: "OpenAI",
    category: "AI",
    icon: "🤖",
    auth: "api_key",
    envVars: ["OPENAI_API_KEY"],
    capabilities: [{ scope: "chat.completions", label: "AI completions" }],
    docsUrl: "https://platform.openai.com/docs",
    adapter: "planned",
  },
  {
    id: "anthropic",
    name: "Claude",
    category: "AI",
    icon: "✳️",
    auth: "api_key",
    envVars: ["ANTHROPIC_API_KEY"],
    capabilities: [{ scope: "messages", label: "AI messages & tools" }],
    docsUrl: "https://docs.anthropic.com/",
    adapter: "planned",
  },
];

export const providerById = (id: string) => providers.find((p) => p.id === id);

/** A provider is "connected" when all its required env vars are present. */
export function isConfigured(p: Provider): boolean {
  if (p.auth === "none") return true;
  if (p.envVars.length === 0) return false;
  return p.envVars.every((v) => Boolean(process.env[v]));
}
