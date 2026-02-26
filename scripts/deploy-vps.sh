#!/usr/bin/env bash
set -euo pipefail

# Usage:
#   ./scripts/deploy-vps.sh <user@vps_ip_or_host> [domain]
# Example:
#   ./scripts/deploy-vps.sh root@203.0.113.10 yourdomain.com

TARGET="${1:-}"
DOMAIN="${2:-}"

if [[ -z "${TARGET}" ]]; then
  echo "Usage: $0 <user@vps_ip_or_host> [domain]"
  exit 1
fi

if ! command -v rsync >/dev/null 2>&1; then
  echo "Error: rsync is required."
  exit 1
fi

if ! command -v ssh >/dev/null 2>&1; then
  echo "Error: ssh is required."
  exit 1
fi

APP_NAME="crystal-prompter"
APP_DIR="/var/www/${APP_NAME}"
PORT="3000"
SERVER_NAME="${DOMAIN:-${TARGET#*@}}"

echo "==> Syncing project files to ${TARGET}:${APP_DIR}"
rsync -avz --delete \
  --exclude "node_modules" \
  --exclude ".git" \
  --exclude ".env" \
  --exclude "*.log" \
  ./ "${TARGET}:${APP_DIR}/"

echo "==> Running remote setup on ${TARGET}"
ssh "${TARGET}" "bash -s" <<EOF
set -euo pipefail

APP_NAME="${APP_NAME}"
APP_DIR="${APP_DIR}"
PORT="${PORT}"
SERVER_NAME="${SERVER_NAME}"

if [ "\$(id -u)" -eq 0 ]; then
  SUDO=""
else
  SUDO="sudo"
fi

echo "---- Installing system packages"
\${SUDO} apt-get update -y
\${SUDO} apt-get install -y curl nginx

echo "---- Installing Node.js 22.x"
curl -fsSL https://deb.nodesource.com/setup_22.x | \${SUDO} -E bash -
\${SUDO} apt-get install -y nodejs

echo "---- Installing PM2"
\${SUDO} npm i -g pm2

echo "---- Preparing app directory"
\${SUDO} mkdir -p "\${APP_DIR}"
if [ -n "\${SUDO}" ]; then
  \${SUDO} chown -R "\$USER:\$USER" "\${APP_DIR}"
fi

cd "\${APP_DIR}"

if [ ! -f ".env" ]; then
  cp .env.example .env
  echo "Created .env from .env.example"
fi

echo "---- Installing npm dependencies"
npm ci --omit=dev

echo "---- Starting app via PM2"
if pm2 describe "\${APP_NAME}" >/dev/null 2>&1; then
  pm2 restart "\${APP_NAME}" --update-env
else
  pm2 start server.js --name "\${APP_NAME}"
fi
pm2 save

echo "---- Configuring PM2 startup"
pm2 startup systemd -u "\$USER" --hp "\$HOME" >/tmp/pm2-startup-cmd.txt || true
if grep -q "sudo" /tmp/pm2-startup-cmd.txt; then
  bash /tmp/pm2-startup-cmd.txt || true
fi
rm -f /tmp/pm2-startup-cmd.txt

echo "---- Configuring Nginx reverse proxy"
\${SUDO} tee "/etc/nginx/sites-available/\${APP_NAME}" >/dev/null <<NGINXCONF
server {
  listen 80;
  server_name \${SERVER_NAME};

  location / {
    proxy_pass http://127.0.0.1:\${PORT};
    proxy_http_version 1.1;
    proxy_set_header Upgrade \$http_upgrade;
    proxy_set_header Connection "upgrade";
    proxy_set_header Host \$host;
    proxy_set_header X-Real-IP \$remote_addr;
    proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto \$scheme;
  }
}
NGINXCONF

\${SUDO} ln -sf "/etc/nginx/sites-available/\${APP_NAME}" "/etc/nginx/sites-enabled/\${APP_NAME}"
\${SUDO} rm -f /etc/nginx/sites-enabled/default
\${SUDO} nginx -t
\${SUDO} systemctl reload nginx

echo "---- Health check"
curl -sS "http://127.0.0.1:\${PORT}/api/health" || true

echo "✅ Deploy complete"
echo "App: \${APP_DIR}"
echo "PM2: pm2 status"
echo "Logs: pm2 logs \${APP_NAME}"
echo "URL: http://\${SERVER_NAME}"
EOF

echo "Done. If you use a domain, point DNS A record to your VPS IP."
echo "Optional SSL:"
echo "  sudo apt install -y certbot python3-certbot-nginx"
echo "  sudo certbot --nginx -d ${SERVER_NAME}"

