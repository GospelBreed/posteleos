# PostEleos

**Plan, publish and measure every social post from one calendar.**

PostEleos schedules posts to 30+ social and chat channels (X, LinkedIn, Facebook, Instagram,
Threads, TikTok, YouTube, Pinterest, Reddit, Bluesky, Mastodon, Telegram, Discord, Slack,
WordPress and more), with a shared calendar, team review, a media library, analytics,
AI writing and image help, webhooks, a public API and an MCP server for AI agents.

PostEleos is a rebranded fork of [Postiz](https://github.com/gitroomhq/postiz-app), licensed
under AGPL-3.0. See [NOTICE.md](NOTICE.md).

## Run it (Docker)

```bash
docker compose build          # builds the posteleos:latest image from this repo
docker compose up -d          # app on http://localhost:4007
```

Before you host it for other people, set these in `docker-compose.yaml`:

| Setting | What it does |
| --- | --- |
| `MAIN_URL`, `FRONTEND_URL`, `NEXT_PUBLIC_BACKEND_URL` | Your public address |
| `JWT_SECRET` | A long random string, unique to your install |
| `SOURCE_CODE_URL` | Public link to this repository. AGPL-3.0 requires it; it is shown on the sign-in page |
| `TERMS_URL`, `PRIVACY_URL` | Your terms and privacy pages; the sign-up notice appears only when both are set |
| `DISABLE_REGISTRATION` | `true` once your own accounts exist, if the install is private |
| Channel keys (`LINKEDIN_CLIENT_ID`, `FACEBOOK_APP_ID`, ...) | One developer app per channel you want to offer |

The full list of settings is in [.env.example](.env.example).

## Develop

Node 22 and pnpm 10 (`npm i -g pnpm@10.6.1`), plus Postgres, Redis and Temporal
(`pnpm run dev:docker` starts them).

```bash
pnpm install
cp .env.example .env          # then fill in DATABASE_URL, REDIS_URL, JWT_SECRET, URLs
pnpm run prisma-db-push
pnpm run dev                  # frontend :4200, backend :3000, orchestrator
```

## Taking updates from Postiz

```bash
git fetch upstream
git merge upstream/main
node rebrand/apply.mjs        # re-applies names, colours and icons to the new code
```

`rebrand/apply.mjs` is safe to run any number of times. It deliberately leaves internal names
alone (`@gitroom/*` packages, `POSTIZ_*` settings, `x-postiz-*` headers) so upgrades stay easy.

## Licence

AGPL-3.0, same as Postiz. If you let other people use PostEleos over a network, you must offer
them the source code of the version you run, including your changes: set `SOURCE_CODE_URL`.
