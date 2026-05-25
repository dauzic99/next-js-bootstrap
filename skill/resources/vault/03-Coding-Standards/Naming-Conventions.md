# 📁 File & Naming Conventions

All directories, files, variables, and components must adhere to the conventions mapped below to ensure a clean codebase.

---

## 1. Directory Structure

| Location | Purpose | Convention |
|---|---|---|
| `app/` | Next.js App Router Page boundaries | Next.js standards (`page.tsx`, `layout.tsx`, `loading.tsx`) |
| `components/` | Shared React components | `kebab-case.tsx` |
| `components/` (Client Wrappers) | Clientside interactive wrappers | `[Name]Client.tsx` (PascalCase + Client suffix) |
| `lib/` | Server/Client fetch utilities, hooks, constants | `camelCase.ts` |
| `hooks/` | Custom React hooks | `use[Name].ts` (camelCase prefixed with use) |

## 2. Variables & Declarations

*   **Components & Interfaces**: `PascalCase` (e.g. `UserDashboardClient`, `interface UserProfile`)
*   **Functions & Methods**: `camelCase` (e.g. `apiFetch`, `handleSubmit`)
*   **Constants (Module-level)**: `SCREAMING_SNAKE_CASE` (e.g. `API_BASE_URL`, `DEFAULT_TIMEOUT`)
