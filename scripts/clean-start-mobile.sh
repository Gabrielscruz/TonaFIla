#!/usr/bin/env bash

set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
MOBILE_DIR="$ROOT_DIR/app/mobile"

if [ -f "$HOME/.nvm/nvm.sh" ]; then
  # Use the project's pinned Node version when nvm is available.
  # shellcheck disable=SC1090
  source "$HOME/.nvm/nvm.sh"
  nvm use >/dev/null
fi

pkill -f "expo start" 2>/dev/null || true
pkill -f "node_modules/.bin/expo" 2>/dev/null || true

cd "$MOBILE_DIR"
exec npx expo start --clear --host lan
