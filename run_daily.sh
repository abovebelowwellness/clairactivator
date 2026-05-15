#!/usr/bin/env bash
# Cron job — run at 8:00 AM every day:
# 0 8 * * * /path/to/clairactivator/run_daily.sh >> /path/to/clairactivator/outlier.log 2>&1

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR"

# Activate virtualenv if present
if [ -d ".venv" ]; then
  source .venv/bin/activate
fi

python outlier_tracker.py
