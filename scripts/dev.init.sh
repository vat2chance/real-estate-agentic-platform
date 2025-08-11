#!/usr/bin/env bash
set -euo pipefail
echo "Initializing dev environment..."
cp -n .env.example .env || true
