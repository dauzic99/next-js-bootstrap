# Next.js Agent Bootstrap & Reusable API Fetch Framework

This repository provides a standardized architecture, code style conventions, and an Obsidian-friendly agent vault designed to guide AI agents (like Gemini or Claude) when working on Next.js App Router projects. 

It replicates the premium vanilla CSS design systems and agent restrictions from **IsyaratPintar**, and integrates the proxy-based API client/server fetching handlers from **AdminGratispol**.

---

## What's Included

*   **Agent Guidelines (`AGENTS.md`)**: Reusable rules, naming conventions, dynamic import mandates, and strict security instructions.
*   **Obsidian Knowledge Vault (`.agent/vault/`)**: Pre-populated markdown notes for architecture, coding standards, decisions, and changelogs.
*   **API Fetch Client & Server Helpers (`api-client.ts`, `api-server.ts`)**: Structured fetch wrappers connecting components to external REST backends safely.
*   **API Proxy Handler (`proxy-route.ts`)**: Catch-all proxy route to forward clientside fetch requests, appending headers and tokens securely on the server side.
*   **SEO Utility (`seo.ts`)**: Reusable metadata configuration wrapper.
*   **Design Tokens Baseline (`globals.css`, `layout.tsx`)**: Typography and color token variables mapping standard premium themes.

---

## Installation & Setup

### 1. Install the Skill Locally
Run the installer script in this directory to symlink this skill folder to your global Gemini configurations:
```bash
chmod +x install.sh
./install.sh
```

### 2. Scaffold a New Project
In any terminal, navigate to the folder where you want to start a new Next.js project and run the bootstrap script:
```bash
/Users/dauzic/.gemini/config/skills/nextjs-agent-bootstrap/scripts/bootstrap.sh .
```
This will scaffold the directory layout, setup the Obsidian vault notes, and configure standard Next.js App Router files.
