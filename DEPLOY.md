# Deploying Nucleus

Nucleus is a zero-config Next.js 15 app. It builds and runs on Vercel with no
setup. This takes ~2 minutes and gives you a shareable URL that works on phone,
tablet and desktop (and can be installed to your home screen as an app).

## First-time deploy

1. Go to **[vercel.com/new](https://vercel.com/new)** and sign in with GitHub.
2. Import the repository **`rajat93m/Rajat`**.
3. Under **Branch**, choose **`claude/ai-business-os-design-wqq0zc`**
   (or merge it to `main` first and deploy `main`).
4. Framework is auto-detected as **Next.js** — leave everything default.
5. Click **Deploy**.

You'll get a `https://<project>.vercel.app` URL. Open it → it redirects to your
dashboard. On mobile, use "Add to Home Screen" to install it like an app.

## Updating what's live

Once the project is connected, **every push auto-redeploys** — no action needed.
Pushing to the deployed branch updates the live site within a minute.

## Turning on the connections (do this after the first deploy)

Add credentials under **Vercel → Project → Settings → Environment Variables**,
then redeploy. Each integration lights up automatically; until then the app
works with your own data.

| Integration | Variables | Notes |
|---|---|---|
| Outlook / Microsoft 365 | `NEXT_PUBLIC_MS_CLIENT_ID` (+ optional `NEXT_PUBLIC_MS_TENANT_ID`) | Register an Azure app as a **Single-page application** (no secret). Delegated `Mail.Read` + `Calendars.Read`. Users click "Sign in with Microsoft" in Inbox/Calendar — powers real email & events |
| Weather | — | Works with no key (Open-Meteo) |

See `.env.example` for the full list. For local development, copy it to
`.env.local`.

## Local run

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # verify production build
```

## A note on data persistence

Tasks you create are saved in your browser (localStorage) today — great for a
single device. To sync across your laptop and phone, the next step is a hosted
database + login; the app's data layer is isolated so that upgrade won't change
the UI.
