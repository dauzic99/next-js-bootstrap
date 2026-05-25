# 🤖 AGENTS.md — Project Agent Rules

> **MANDATORY**: Every AI agent working on this codebase MUST follow this file. No exceptions.

---

## 📚 Step 0: Check the Vault FIRST

Before writing any code, **open and read the relevant vault note**:

```
.agent/vault/
├── 00-Meta/Home.md          ← Start here every session
├── 00-Meta/Glossary.md      ← Terminology mapping
├── 01-Architecture/
│   ├── System-Design.md     ← Boundaries & endpoints
│   ├── Data-Flow.md         ← Server-client communication
│   └── Tech-Stack.md        ← Libraries & rationale
├── 02-Design-System/
│   ├── Design-Tokens.md     ← Styling specs
│   └── Component-Patterns.md ← Components guidelines
├── 03-Coding-Standards/
│   ├── Restrictions.md      ← Hard NOs ← READ THIS FIRST
│   └── Naming-Conventions.md ← Directories and files naming
└── 05-Decisions/
```

**If the vault doesn't exist or a note is missing**, create it before proceeding.

---

## 🏗️ Architecture Rules

### Server vs Client Components
- **`page.tsx` files = Server Components** by default (async, handle direct database queries or API fetches).
- Add `"use client"` only for components requiring hooks (`useState`, `useEffect`), event handlers, or browser APIs.
- Pass data loaded in Server Components down as props to Client Components.
- **Never import clientside utilities or fetch components in layout/page boundaries directly without verification.**

### Data Fetching & Mutations
- All backend REST actions are routed through `lib/api-client.ts` (for client files) or `lib/api-server.ts` (for server actions/page files).
- Clientside requests MUST be proxied through `/api/proxy/*` to ensure authorization tokens, cookies, and secret API keys are never exposed in the browser inspector.
- Server Actions must validate inputs before querying API servers.

### Bundle Optimization
- Heavy client components using canvas, charts, webcams, or third-party API scripts must be dynamically loaded inside Client Components using `next/dynamic` with `{ ssr: false }`.

---

## 🎨 UI/Styling Rules

- **Colors**: From design tokens only (Tailwind variables / CSS custom properties in `globals.css`). No raw hex values.
- **Typography**: Nunito/Fredoka or system fonts configured in `layout.tsx`.
- **Icons**: `lucide-react` only. Do not install extra icon libraries without authorization.

---

## 🚫 Hard Restrictions

1. **No direct API fetching on Client Components** — always proxy through `/api/proxy/*`.
2. **No unprotected server action mutations** — verify sessions before executing write operations.
3. **No hardcoded secrets** — credentials must be loaded via `process.env`.
4. **No large client bundles** — dynamic import heavy utilities on demand.
5. **Type Safety**: Always run `npx tsc --noEmit` to verify type completeness before marking work as done.
