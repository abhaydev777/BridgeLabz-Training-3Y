#!/usr/bin/env bash
# Starts one json-server per question (ports 3001 - 3006) so all six pages can run together.
# Author: Abhay Pratap Singh
#
# Usage:   ./start-servers.sh        (Ctrl+C stops all of them)
#
# Why json-server@0.17.4 and not just "json-server"?
# The latest npm release is a 1.0 beta which removed the ?q= full text search
# that Q1 uses and changed how ids work. 0.17.4 is the stable version.

cd "$(dirname "$0")" || exit 1

VERSION="0.17.4"

# stop every server when this script is stopped.
# npx starts json-server as a child process, so killing only the npx PIDs
# would leave the servers running. "kill 0" signals the whole process group.
cleanup() {
  trap - EXIT INT TERM
  echo ""
  echo "Stopping servers..."
  kill 0 2>/dev/null
}
trap cleanup EXIT INT TERM

for i in 1 2 3 4 5 6; do
  port=$((3000 + i))
  npx --yes "json-server@$VERSION" --watch "q$i/db.json" --port "$port" --quiet &
  echo "Q$i  -> http://localhost:$port  (q$i/db.json)"
done

echo ""
echo "All servers started. Open index.html in the browser. Press Ctrl+C to stop."
wait
