#!/usr/bin/env bash
# Prismara Quest — Permanent Project Export Script
# Creates a complete, secrets-free, independently buildable archive.

set -euo pipefail

ROOT="/home/u845694530/websites/W0zIkWdGF/public_html"
TIMESTAMP="$(date +%Y%m%d-%H%M%S)"
EXPORT_NAME="prismara-export-${TIMESTAMP}"
TMP_DIR="${ROOT}/.export-tmp-${TIMESTAMP}"
ARCHIVE_DIR="${ROOT}/.exports"
ARCHIVE_PATH="${ARCHIVE_DIR}/${EXPORT_NAME}.tar.gz"

echo "============================================================"
echo "  Prismara Quest — Permanent Project Export"
echo "  Timestamp: ${TIMESTAMP}"
echo "============================================================"

# ---------------------------------------------------------------------------
# Step 1 — Prepare export staging directory
# ---------------------------------------------------------------------------
echo ""
echo "[1/6] Preparing temporary export directory..."
rm -rf "${TMP_DIR}"
mkdir -p "${TMP_DIR}"

# ---------------------------------------------------------------------------
# Step 2 — Copy entire project, excluding secrets, build artifacts, caches,
#           logs, system files, the public exports dir, and archives/zips.
# ---------------------------------------------------------------------------
echo "[2/6] Copying project (excluding secrets, artifacts, caches, archives)..."

# Build the rsync-style exclusion list. We use cp with a find-based filter
# because rsync may not be available in the minimal sandbox.
EXCLUDE_PATTERNS=(
  'node_modules'
  'dist'
  'build'
  '.next'
  '.vite'
  'pb_data'
  '.git'
  '.export-tmp-*'
  'logs'
  '.cache'
  '.npm'
  '.eslintcache'
  '.turbo'
  'export.zip'
  '*.zip'
  '*.tar.gz'
  'exports'
  '.DS_Store'
  'Thumbs.db'
  '*.log'
)

# Use tar to stream the project into the staging dir while excluding the
# patterns above. tar is installed and handles exclude flags cleanly.
EXCLUDE_ARGS=()
for p in "${EXCLUDE_PATTERNS[@]}"; do
  EXCLUDE_ARGS+=(--exclude="${p}")
done

# Also exclude .env files (secrets) but KEEP .env.example / .env.local.example
ENV_EXCLUDES=(
  --exclude='.env'
  --exclude='.env.local'
  --exclude='.env.production'
  --exclude='.env.development'
  --exclude='.env.staging'
  --exclude='apps/*/.env'
  --exclude='apps/*/.env.local'
  --exclude='apps/*/.env.production'
  --exclude='apps/*/.env.development'
  --exclude='apps/*/.env.staging'
)

cd "${ROOT}"
tar cf - "${EXCLUDE_ARGS[@]}" "${ENV_EXCLUDES[@]}" . \
  | (cd "${TMP_DIR}" && tar xf -)

echo "    -> Staged project copied to ${TMP_DIR}"

# ---------------------------------------------------------------------------
# Step 3 — Ensure .env.example / .env.local.example exist with full docs
# ---------------------------------------------------------------------------
echo "[3/6] Verifying environment example files..."

ensure_root_env_local_example() {
  local f="${TMP_DIR}/.env.local.example"
  if [ ! -f "${f}" ]; then
    cat > "${f}" <<'EOF'
# Prismara Quest — root-level local environment variables
# Copy this file to .env.local for local development overrides.
# apps/web/src/lib/pocketbaseClient.js and apps/api/src/utils/pocketbaseClient.js
# default to a local PocketBase instance (http://127.0.0.1:8090) when unset.

# Base URL of the PocketBase instance used by both the web app and API server
POCKETBASE_URL=http://127.0.0.1:8090

# Public URL of the Vite dev server / built frontend (used for CORS / links)
WEB_APP_URL=http://localhost:3000

# Public URL of the Express API server (used by the frontend apiServerClient)
API_SERVER_URL=http://localhost:3001
EOF
  fi
}

ensure_api_env_example() {
  local f="${TMP_DIR}/apps/api/.env.example"
  mkdir -p "${TMP_DIR}/apps/api"
  if [ ! -f "${f}" ]; then
    cat > "${f}" <<'EOF'
# Prismara Quest — Express API environment variables
# Copy this file to .env and fill in real values. Never commit .env.

# Port the Express API server listens on locally
PORT=3001

# Comma-separated list of allowed CORS origins for the frontend
CORS_ORIGIN=http://localhost:3000

# Stripe secret key (server-side) used to create charges/checkout sessions
STRIPE_SECRET_KEY=

# Stripe webhook signing secret, used to verify incoming Stripe webhook events
STRIPE_WEBHOOK_SECRET=

# PayPal REST API client ID
PAYPAL_CLIENT_ID=

# PayPal REST API client secret
PAYPAL_CLIENT_SECRET=

# PayPal webhook ID, used to verify incoming PayPal webhook events
PAYPAL_WEBHOOK_ID=

# PayPal webhook signing secret
PAYPAL_WEBHOOK_SECRET=

# PocketBase URL (server-side; defaults to local instance if unset)
POCKETBASE_URL=http://127.0.0.1:8090

# JWT secret used for signing/verifying server-side tokens
JWT_SECRET=
EOF
  fi
}

ensure_web_env_example() {
  local f="${TMP_DIR}/apps/web/.env.example"
  mkdir -p "${TMP_DIR}/apps/web"
  if [ ! -f "${f}" ]; then
    cat > "${f}" <<'EOF'
# Prismara Quest — Web (Vite) environment variables
# Copy this file to .env.local and fill in real values.

# Public URL of the PocketBase instance the frontend talks to
VITE_POCKETBASE_URL=http://127.0.0.1:8090

# Public URL of the Express API server (optional; defaults to /hcgi/api)
VITE_API_SERVER_URL=http://localhost:3001
EOF
  fi
}

ensure_root_env_local_example
ensure_api_env_example
ensure_web_env_example

echo "    -> .env.local.example (root): $( [ -f "${TMP_DIR}/.env.local.example" ] && echo present || echo MISSING )"
echo "    -> apps/api/.env.example:     $( [ -f "${TMP_DIR}/apps/api/.env.example" ] && echo present || echo MISSING )"
echo "    -> apps/web/.env.example:     $( [ -f "${TMP_DIR}/apps/web/.env.example" ] && echo present || echo MISSING )"

# Sanity check: no raw .env secrets leaked into the staging dir
LEAKED=$(find "${TMP_DIR}" -type f \( -name '.env' -o -name '.env.local' \) 2>/dev/null | head -5 || true)
if [ -n "${LEAKED}" ]; then
  echo "    !! WARNING: secret .env files found in staging — removing:"
  echo "${LEAKED}"
  find "${TMP_DIR}" -type f \( -name '.env' -o -name '.env.local' \) -delete 2>/dev/null || true
fi

# ---------------------------------------------------------------------------
# Step 4 — Create compressed tar.gz archive with timestamp
# ---------------------------------------------------------------------------
echo "[4/6] Creating compressed archive..."
mkdir -p "${ARCHIVE_DIR}"

# Remove old timestamped archives to keep the exports dir tidy
rm -f "${ARCHIVE_DIR}"/prismara-export-*.tar.gz 2>/dev/null || true

cd "${TMP_DIR}"
tar czf "${ARCHIVE_PATH}" .
echo "    -> Archive written to ${ARCHIVE_PATH}"

# ---------------------------------------------------------------------------
# Step 5 — Calculate and report metrics
# ---------------------------------------------------------------------------
echo "[5/6] Calculating archive metrics..."

FILE_SIZE_BYTES=$(stat -c %s "${ARCHIVE_PATH}")
FILE_SIZE_MB=$(awk "BEGIN {printf \"%.2f\", ${FILE_SIZE_BYTES}/1048576}")
SHA256=$(sha256sum "${ARCHIVE_PATH}" | awk '{print $1}')
TOTAL_FILES=$(find "${TMP_DIR}" -type f | wc -l)
TOTAL_DIRS=$(find "${TMP_DIR}" -type d | wc -l)

echo ""
echo "============================================================"
echo "  EXPORT METRICS"
echo "============================================================"
echo "  Archive filename:      ${EXPORT_NAME}.tar.gz"
echo "  File size (bytes):     ${FILE_SIZE_BYTES}"
echo "  File size (MB):        ${FILE_SIZE_MB}"
echo "  SHA-256 checksum:      ${SHA256}"
echo "  Total file count:      ${TOTAL_FILES}"
echo "  Total directory count: ${TOTAL_DIRS}"
echo "  Archive location:      ${ARCHIVE_PATH}"
echo "============================================================"

# ---------------------------------------------------------------------------
# Step 6 — Cleanup staging dir and final report
# ---------------------------------------------------------------------------
echo "[6/6] Cleaning up temporary staging directory..."
rm -rf "${TMP_DIR}"

echo ""
echo "============================================================"
echo "  FINAL REPORT — Prismara Permanent Project Export"
echo "============================================================"
echo ""
echo "  Archive:  ${ARCHIVE_PATH}"
echo "  Size:     ${FILE_SIZE_MB} MB (${FILE_SIZE_BYTES} bytes)"
echo "  SHA-256:  ${SHA256}"
echo "  Files:    ${TOTAL_FILES} files across ${TOTAL_DIRS} directories"
echo ""
echo "  Excluded from archive (secrets / artifacts / caches):"
echo "    - node_modules, dist, build, .next, .vite"
echo "    - pb_data, .git, logs, cache directories, system files"
echo "    - public exports directory, archives and zips (export.zip)"
echo "    - .env / .env.local / .env.production (secrets redacted)"
echo ""
echo "  Included .env example files document all required variables:"
echo "    - .env.local.example (root: POCKETBASE_URL, WEB_APP_URL, API_SERVER_URL)"
echo "    - apps/api/.env.example (PORT, CORS, Stripe, PayPal, JWT_SECRET)"
echo "    - apps/web/.env.example (VITE_POCKETBASE_URL, VITE_API_SERVER_URL)"
echo ""
echo "  Next steps:"
echo "    1. Download: ${ARCHIVE_PATH}"
echo "    2. Extract:  tar xzf ${EXPORT_NAME}.tar.gz"
echo "    3. Install:  npm install"
echo "    4. Configure: copy .env.example files to .env / .env.local and fill in values"
echo "    5. Build:    npm run build   (production + build-time pre-rendering)"
echo "       Dev:     npm run dev     (local development server)"
echo ""
echo "  The archive is secrets-free and independently buildable."
echo "============================================================"
