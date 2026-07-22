import { NextRequest, NextResponse } from "next/server";
import { sessionToken, SESSION_COOKIE } from "@/lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Reports which login methods are configured and whether the current request
// carries a valid password session. The client login gate uses this.
export async function GET(req: NextRequest) {
  const APP_PASSWORD = process.env.APP_PASSWORD;
  const authed =
    Boolean(APP_PASSWORD) &&
    req.cookies.get(SESSION_COOKIE)?.value === sessionToken(APP_PASSWORD!);

  return NextResponse.json({
    microsoftConfigured: Boolean(process.env.NEXT_PUBLIC_MS_CLIENT_ID),
    passwordConfigured: Boolean(APP_PASSWORD),
    authed,
  });
}
