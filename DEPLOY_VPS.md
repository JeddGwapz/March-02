# Deploy to VPS (Ubuntu)

This project runs with:
- `node server.js`
- PM2 process manager
- Nginx reverse proxy to port `3000`

## Auto Deploy (GitHub Actions)

A workflow is included at:
- `.github/workflows/deploy-vps.yml`

It auto-deploys on every push to `main` (and can also run manually via `workflow_dispatch`).

### Required GitHub Secrets

Set these in your GitHub repo:
- `VPS_HOST` (example: `203.0.113.10`)
- `VPS_USER` (example: `root`)
- `VPS_SSH_KEY` (private key content)

Optional:
- `VPS_PORT` (default `22`)
- `VPS_DOMAIN` (used in Nginx `server_name`)

### SSH key quick setup (if needed)

On local machine:

```bash
ssh-keygen -t ed25519 -C "github-actions-deploy" -f ~/.ssh/github_actions_vps
```

Copy public key to VPS:

```bash
ssh-copy-id -i ~/.ssh/github_actions_vps.pub root@YOUR_VPS_IP
```

Then put the private key file content (`~/.ssh/github_actions_vps`) into GitHub secret `VPS_SSH_KEY`.

## 1. Run the deploy script from your local machine

```bash
cd "/Users/jeddgwapz/Documents/Crystal Prompter - Project 1"
chmod +x scripts/deploy-vps.sh
./scripts/deploy-vps.sh root@YOUR_VPS_IP yourdomain.com
```

If you do not have a domain yet:

```bash
./scripts/deploy-vps.sh root@YOUR_VPS_IP
```

## 2. Edit production env on VPS

```bash
ssh root@YOUR_VPS_IP
cd /var/www/crystal-prompter
nano .env
pm2 restart crystal-prompter --update-env
```

Recommended `.env` updates:
- `NODE_ENV=production`
- `PORT=3000`
- `RATE_LIMIT_MAX=200` (or preferred value)
- `TRANSLATE_ENABLED=true|false` based on your need

## 3. Check app status

```bash
pm2 status
pm2 logs crystal-prompter
curl http://127.0.0.1:3000/api/health
```

## 4. Optional SSL (HTTPS)

```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com
```

## Notes
- Script excludes `.env`, `node_modules`, and `.git` when syncing.
- SQLite DB path is from `DB_PATH` (default `./database/crystal_prompter.db`).
- Re-deploy by running the same deploy script again.
