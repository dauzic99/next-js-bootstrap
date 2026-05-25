#!/bin/bash

# ==============================================================================
# Installer Script - Next.js Agent Bootstrap Skill
# ==============================================================================

set -e

SKILL_DIR="$(pwd)/skill"
DEST_DIR="$HOME/.gemini/config/skills/nextjs-agent-bootstrap"

echo "✨ Installing nextjs-agent-bootstrap skill to global config..."

# Create parent directories if missing
mkdir -p "$HOME/.gemini/config/skills"

# Check if destination symlink/folder already exists and remove it
if [ -L "$DEST_DIR" ] || [ -e "$DEST_DIR" ]; then
    echo "⚠️  Existing skill link detected. Removing old link..."
    rm -rf "$DEST_DIR"
fi

# Create symlink
ln -s "$SKILL_DIR" "$DEST_DIR"

echo "✅ Symlink created: $DEST_DIR -> $SKILL_DIR"
echo "🎉 Skill installed successfully! You can now instruct the AI in any folder to trigger it."
