#!/bin/bash
set -euo pipefail
cd -- "$(dirname -- "$0")"
port="${1:-4002}"
case "$port" in 4002|5002|6002) ;; *) echo "Use port 4002, 5002 or 6002." >&2; exit 2;; esac
server="$PWD/server.py"
pid="$(lsof -nP -tiTCP:"$port" -sTCP:LISTEN || true)"
if [[ -n "$pid" ]]; then
  running="$(ps -p "$pid" -o command= 2>/dev/null || true)"
  case "$running" in
    "python3 $server --port $port") kill -TERM "$pid" ;;
    *) echo "Port $port is in use by another process. It was left running." >&2; exit 1 ;;
  esac
  for ((i=0; i<30; i++)); do
    if ! kill -0 "$pid" 2>/dev/null; then break; fi
    sleep 0.1
  done
fi
exec python3 "$server" --port "$port"
