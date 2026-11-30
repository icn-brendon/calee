#!/usr/bin/env bash
# Mobile Calendar > Week regression loop. Everything executable runs in
# disposable Docker containers: no bind mounts, no published ports, and the
# test network has no route out.
#
#   frontend/e2e/run.sh                 # test the working tree
#   frontend/e2e/run.sh --ref HEAD      # test a committed baseline
#   frontend/e2e/run.sh -- --project=chromium-iphone -g "touch drag"
#
# Env: DOCKER_CONTEXT (default desktop-linux), HA_IMAGE, NODE_IMAGE, PW_IMAGE,
#      ARTIFACTS (dir for screenshots/traces), KEEP_IMAGES=1.
set -euo pipefail

REF=""
PW_ARGS=()
while [ $# -gt 0 ]; do
  case "$1" in
    --ref) REF="$2"; shift 2 ;;
    --) shift; PW_ARGS=("$@"); break ;;
    *) echo "unknown argument: $1" >&2; exit 2 ;;
  esac
done

HERE="$(cd "$(dirname "$0")" && pwd)"
ROOT="$(git -C "$HERE" rev-parse --show-toplevel)"
DOCKER=(docker --context "${DOCKER_CONTEXT:-desktop-linux}")
ID="calee-e2e-$$"
SCRATCH="$(mktemp -d "${TMPDIR:-/tmp}/calee-e2e.XXXXXX")"
ARTIFACTS="${ARTIFACTS:-}"

cleanup() {
  "${DOCKER[@]}" rm -f "$ID-pw" "$ID-ha" >/dev/null 2>&1 || true
  "${DOCKER[@]}" network rm "$ID" >/dev/null 2>&1 || true
  if [ -z "${KEEP_IMAGES:-}" ]; then
    "${DOCKER[@]}" rmi "$ID-ha" "$ID-pw" >/dev/null 2>&1 || true
  fi
  rm -rf "$SCRATCH"
}
trap cleanup EXIT

# Source under test: a committed ref, or tracked + untracked working-tree files.
mkdir -p "$SCRATCH/src"
if [ -n "$REF" ]; then
  git -C "$ROOT" archive "$REF" frontend custom_components | tar -x -C "$SCRATCH/src"
  echo "==> source: $REF ($(git -C "$ROOT" rev-parse --short "$REF"))"
else
  (cd "$ROOT" && git ls-files -co --exclude-standard -z frontend custom_components \
    | tar -c --null -T - | tar -x -C "$SCRATCH/src")
  echo "==> source: working tree"
fi
# The harness itself always comes from the working tree.
cp "$HERE/Dockerfile.ha" "$SCRATCH/src/Dockerfile.ha"

BUILD_ARGS=()
[ -n "${HA_IMAGE:-}" ] && BUILD_ARGS+=(--build-arg "HA_IMAGE=$HA_IMAGE")
[ -n "${NODE_IMAGE:-}" ] && BUILD_ARGS+=(--build-arg "NODE_IMAGE=$NODE_IMAGE")
PW_BUILD_ARGS=()
[ -n "${PW_IMAGE:-}" ] && PW_BUILD_ARGS+=(--build-arg "PW_IMAGE=$PW_IMAGE")

echo "==> building panel + Home Assistant image"
"${DOCKER[@]}" build -q ${BUILD_ARGS[@]+"${BUILD_ARGS[@]}"} -f "$SCRATCH/src/Dockerfile.ha" -t "$ID-ha" "$SCRATCH/src" >/dev/null
echo "==> building Playwright image"
"${DOCKER[@]}" build -q ${PW_BUILD_ARGS[@]+"${PW_BUILD_ARGS[@]}"} -f "$HERE/Dockerfile.pw" -t "$ID-pw" "$HERE" >/dev/null

"${DOCKER[@]}" network create --internal "$ID" >/dev/null
"${DOCKER[@]}" run -d --name "$ID-ha" --network "$ID" --network-alias ha \
  -e TZ=Australia/Adelaide "$ID-ha" >/dev/null

echo "==> running Playwright"
set +e
"${DOCKER[@]}" run --name "$ID-pw" --network "$ID" --shm-size=256m \
  -e HA_URL=http://ha:8123 -e CI=1 "$ID-pw" \
  npx playwright test ${PW_ARGS[@]+"${PW_ARGS[@]}"}
STATUS=$?
set -e

if [ -n "$ARTIFACTS" ]; then
  mkdir -p "$ARTIFACTS"
  "${DOCKER[@]}" cp "$ID-pw:/e2e/test-results/." "$ARTIFACTS/" >/dev/null 2>&1 || true
  echo "==> artifacts: $ARTIFACTS"
fi
if [ "$STATUS" -ne 0 ]; then
  echo "==> Home Assistant log tail"
  "${DOCKER[@]}" logs --tail 25 "$ID-ha" 2>&1 | sed 's/^/    /' || true
fi
exit "$STATUS"
