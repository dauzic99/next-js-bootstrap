# 🚫 Hard Restrictions

These rules are strict boundaries. Any deviation will result in broken builds, security vulnerabilities, or performance bottlenecks.

---

## 🔑 1. Secrets & Credentials
- Do NOT hardcode API credentials, bearer tokens, or client passwords.
- Always load credentials from environment variables (`process.env.API_KEY`, etc.).
- Ensure that the `.env` file is added to `.gitignore` and is never committed.

## 🌐 2. Client Components Data Fetching
- Do NOT perform direct external REST requests (`fetch("https://api...")`) from components compiled with `"use client"`.
- Browser clients must proxy calls through `/api/proxy/*` to append headers and authorization credentials securely on the server-side.

## 📦 3. Bundle Weight & Hydration
- Heavy widgets (camera tracks, interactive charts, geolocation tools) must be imported using `dynamic` with `{ ssr: false }` inside Client Component wrappers.
- Do NOT use `{ ssr: false }` directly inside Next.js Server Component page definitions.

## 🧪 4. Build Readiness
- Always execute `npx tsc --noEmit` to verify type completeness before marking files as verified.
- Proactively run `npm run build` locally to catch static route optimization warnings early.
