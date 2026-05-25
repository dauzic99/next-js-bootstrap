---
name: nextjs-agent-bootstrap
description: "Bootstrap a new Next.js App Router project or inject standard AGENTS.md + Obsidian Vault configs + client/server API fetch clients into an existing project."
risk: low
source: local
date_added: "2026-05-25"
---

# Skill: Next.js Agent Bootstrap

This skill provides templates and scripts to bootstrap new Next.js App Router projects or refactor existing ones to conform to a premium vanilla styling baseline, cookie-based authenticated API proxy clients, and structured agent vault standards.

---

## Capabilities

1. **Bootstrap Fresh Project**:
   Initializes a clean Next.js App Router directory with ESLint, TypeScript, Tailwind CSS, Prettier, design tokens, API proxy route, API clients, and the Obsidian knowledge vault.
2. **Inject Vault & Rules**:
   Injects `AGENTS.md` and the `.agent/vault/` folder structure into any existing Next.js directory.
3. **Inject API Fetch Helpers**:
   Configures `/lib/api-client.ts`, `/lib/api-server.ts`, and the `/app/api/proxy/[...path]` proxy route handlers.

---

## Scaffolding Usage

To trigger this skill, the user may ask to bootstrap or refactor. Execute the zsh scaffolding script directly:

```bash
/Users/dauzic/.gemini/config/skills/nextjs-agent-bootstrap/scripts/bootstrap.sh [target_directory]
```

If the target directory is empty, it will initialize a fresh project first using:
`npx -y create-next-app@latest [target_directory] --ts --tailwind --eslint --app --src-dir false --import-alias "@/*" --use-npm`

If the target directory already contains a Next.js app, it will merge the configs, copy the API clients, inject `AGENTS.md`, and copy the empty Obsidian vault structure.

---

## Architectural Guidelines to Enforce

When this skill is active, the agent must ensure:
1. **Server Components by Default**: Pages (`page.tsx`) are Server Components. Fetch data directly on the server via `apiFetch`.
2. **Client Components for Interactivity**: Client wrappers (`[Name]Client.tsx`) have `"use client"` and use clientside states or the clientside `api` fetcher.
3. **Dynamic Imports**: Heavy clientside components or packages that use browser APIs (canvas, webcams, complex charting libraries) are loaded via `next/dynamic` with `{ ssr: false }`.
4. **Security & Credentials**: Never hardcode API keys or Authorization headers in clientside code. Route them through the local dynamic API proxy handler `/api/proxy/[...path]`.
