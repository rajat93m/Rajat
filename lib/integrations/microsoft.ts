// ---------------------------------------------------------------------------
// Microsoft 365 (Graph) adapter — email + calendar.
//
// Uses the app-only (client-credentials) flow so the server can read a
// mailbox/calendar without an interactive login. Requires an Azure AD app with
// application permissions (Mail.Read, Calendars.Read) and admin consent.
//
// Env:
//   MS_CLIENT_ID, MS_CLIENT_SECRET, MS_TENANT_ID   — the Azure AD app
//   MS_USER_EMAIL                                  — mailbox to read (UPN)
//
// Every function fails soft: if credentials are absent or Graph errors, it
// returns { connected: false } so the UI falls back to its existing content.
// ---------------------------------------------------------------------------

export interface MailMessage {
  id: string;
  subject: string;
  from: string;
  preview: string;
  receivedAt: string;
  unread: boolean;
  importance: "low" | "normal" | "high";
}

export interface CalendarEvent {
  id: string;
  title: string;
  start: string;
  end: string;
  location: string;
  organizer: string;
  online: boolean;
}

interface TokenCache {
  token: string;
  expiresAt: number;
}
let cache: TokenCache | null = null;

export function microsoftConfigured() {
  return Boolean(
    process.env.MS_CLIENT_ID &&
      process.env.MS_CLIENT_SECRET &&
      process.env.MS_TENANT_ID
  );
}

const mailbox = () => process.env.MS_USER_EMAIL ?? "me";

async function getToken(): Promise<string | null> {
  if (!microsoftConfigured()) return null;
  const now = Date.now();
  if (cache && cache.expiresAt > now + 60_000) return cache.token;

  const tenant = process.env.MS_TENANT_ID!;
  const body = new URLSearchParams({
    client_id: process.env.MS_CLIENT_ID!,
    client_secret: process.env.MS_CLIENT_SECRET!,
    scope: "https://graph.microsoft.com/.default",
    grant_type: "client_credentials",
  });

  try {
    const res = await fetch(
      `https://login.microsoftonline.com/${tenant}/oauth2/v2.0/token`,
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body,
      }
    );
    if (!res.ok) return null;
    const json = await res.json();
    cache = {
      token: json.access_token,
      expiresAt: now + (json.expires_in ?? 3600) * 1000,
    };
    return cache.token;
  } catch {
    return null;
  }
}

async function graph<T>(path: string): Promise<T | null> {
  const token = await getToken();
  if (!token) return null;
  try {
    const res = await fetch(`https://graph.microsoft.com/v1.0${path}`, {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

export async function getRecentMail(top = 15): Promise<{
  connected: boolean;
  messages: MailMessage[];
}> {
  if (!microsoftConfigured()) return { connected: false, messages: [] };
  const data = await graph<{ value: any[] }>(
    `/users/${mailbox()}/messages?$top=${top}&$select=subject,from,bodyPreview,receivedDateTime,isRead,importance&$orderby=receivedDateTime desc`
  );
  if (!data) return { connected: false, messages: [] };
  return {
    connected: true,
    messages: data.value.map((m) => ({
      id: m.id,
      subject: m.subject ?? "(no subject)",
      from: m.from?.emailAddress?.name ?? m.from?.emailAddress?.address ?? "Unknown",
      preview: m.bodyPreview ?? "",
      receivedAt: m.receivedDateTime,
      unread: !m.isRead,
      importance: m.importance ?? "normal",
    })),
  };
}

export async function getUpcomingEvents(top = 10): Promise<{
  connected: boolean;
  events: CalendarEvent[];
}> {
  if (!microsoftConfigured()) return { connected: false, events: [] };
  const data = await graph<{ value: any[] }>(
    `/users/${mailbox()}/events?$top=${top}&$select=subject,start,end,location,organizer,isOnlineMeeting&$orderby=start/dateTime`
  );
  if (!data) return { connected: false, events: [] };
  return {
    connected: true,
    events: data.value.map((e) => ({
      id: e.id,
      title: e.subject ?? "(no title)",
      start: e.start?.dateTime ?? "",
      end: e.end?.dateTime ?? "",
      location: e.location?.displayName ?? "",
      organizer: e.organizer?.emailAddress?.name ?? "",
      online: Boolean(e.isOnlineMeeting),
    })),
  };
}
