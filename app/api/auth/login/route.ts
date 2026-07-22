import { NextRequest, NextResponse } from "next/server";
import { sessionToken, SESSION_COOKIE } from "@/lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Validates email + password against server-only env vars (APP_EMAIL,
// APP_PASSWORD) and, on success, sets an httpOnly session cookie. The password
// is never sent to the client.
export async function POST(req: NextRequest) {
  const { email, password } = await req.json().catch(() => ({}));

  const APP_PASSWORD = process.env.APP_PASSWORD;
  const APP_EMAIL = process.env.APP_EMAIL;

  if (!APP_PASSWORD) {
    return NextResponse.json(
      { error: "Email/password login isn't set up yet. Add APP_PASSWORD in Vercel." },
      { status: 400 }
    );
  }

  const emailOk =
    !APP_EMAIL ||
    (typeof email === "string" &&
      email.trim().toLowerCase() === APP_EMAIL.toLowerCase());

  if (emailOk && password === APP_PASSWORD) {
    const res = NextResponse.json({ ok: true });
    res.cookies.set(SESSION_COOKIE, sessionToken(APP_PASSWORD), {
      httpOnly: true,
      secure: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 30, // 30 days
    });
    return res;
  }

  return NextResponse.json({ error: "Invalid email or password." }, { status: 401 });
}
