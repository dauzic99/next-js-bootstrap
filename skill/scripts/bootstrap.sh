#!/bin/bash

# ==============================================================================
# Scaffolding Script - nextjs-agent-bootstrap
# ==============================================================================

set -e

TARGET_DIR=${1:-"."}
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
RESOURCES_DIR="$(cd "$SCRIPT_DIR/../resources" && pwd)"

echo "🚀 Bootstrapping Next.js Agent Frontend into: $TARGET_DIR"

# 1. Initialize Next.js project if package.json is missing
if [ ! -f "$TARGET_DIR/package.json" ]; then
    echo "📦 No package.json found. Initializing a new Next.js App Router project..."
    npx -y create-next-app@latest "$TARGET_DIR" --ts --tailwind --eslint --app --src-dir false --import-alias "@/*" --use-npm --yes
fi

# 2. Establish directories
echo "📁 Building Agent directories..."
mkdir -p "$TARGET_DIR/.agent/vault/00-Meta"
mkdir -p "$TARGET_DIR/.agent/vault/01-Architecture"
mkdir -p "$TARGET_DIR/.agent/vault/02-Design-System"
mkdir -p "$TARGET_DIR/.agent/vault/03-Coding-Standards"
mkdir -p "$TARGET_DIR/.agent/vault/04-Features"
mkdir -p "$TARGET_DIR/.agent/vault/05-Decisions"
mkdir -p "$TARGET_DIR/.agent/vault/06-Changelog"
mkdir -p "$TARGET_DIR/lib"
mkdir -p "$TARGET_DIR/app/api/proxy/[...path]"

# 3. Copy templates
echo "📄 Injecting guidelines & configs..."
cp "$RESOURCES_DIR/AGENTS.md" "$TARGET_DIR/AGENTS.md"

# Copy Vault Notes
cp -R "$RESOURCES_DIR/vault/" "$TARGET_DIR/.agent/"

# Copy API Utilities & Helpers
cp "$RESOURCES_DIR/api-client.ts" "$TARGET_DIR/lib/api-client.ts"
cp "$RESOURCES_DIR/api-server.ts" "$TARGET_DIR/lib/api-server.ts"
cp "$RESOURCES_DIR/seo.ts" "$TARGET_DIR/lib/seo.ts"

# Copy Proxy Route
cp "$RESOURCES_DIR/proxy-route.ts" "$TARGET_DIR/app/api/proxy/[...path]/route.ts"

# Check if design layout defaults should be copied (only if target doesn't have custom configs)
if [ ! -f "$TARGET_DIR/lib/utils.ts" ]; then
    echo "🎨 Injecting standard layout configurations..."
    mkdir -p "$TARGET_DIR/components"
    cp "$RESOURCES_DIR/layout.tsx" "$TARGET_DIR/app/layout.tsx" || true
    cp "$RESOURCES_DIR/globals.css" "$TARGET_DIR/app/globals.css" || true
fi

echo "✅ Bootstrapping completed successfully! Follow AGENTS.md instructions to build your routes."
