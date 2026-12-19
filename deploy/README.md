# Deploying PostEleos (Hostinger VPS)

Live at https://eleos.techiebreed.org. Runs with Docker Compose in `/opt/posteleos/app` on the
shared Hostinger VPS, behind the server's Caddy (which handles HTTPS).

## First install (root)

```bash
git clone https://github.com/GospelBreed/posteleos.git /opt/posteleos/app
cd /opt/posteleos/app
cp deploy/docker-compose.override.example.yaml docker-compose.override.yaml
chmod 600 docker-compose.override.yaml      # then fill in the CHANGE values
docker compose build
docker compose up -d
```

Add `deploy/Caddyfile.snippet` to `/etc/caddy/Caddyfile`, then
`caddy validate --config /etc/caddy/Caddyfile && systemctl reload caddy`.

DNS: `A eleos -> 179.236.227.248` on techiebreed.org.

## Updating

```bash
cd /opt/posteleos/app && git pull && docker compose build && docker compose up -d
```

The database and uploads live in Docker volumes (`app_postgres-volume`, `app_posteleos-uploads`)
and survive rebuilds.
