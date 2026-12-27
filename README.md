# BLOCKVERSE

An original cross-platform community gaming platform for discovering, creating and sharing interactive worlds. BLOCKVERSE has its own identity, interface and assets and is not affiliated with Roblox.

## Current milestone — frontend foundation

- React + TypeScript + Vite application scaffold.
- Responsive clean-white interface with desktop sidebar and mobile navigation.
- Home and Discover pages intentionally start with an empty catalog; search and genre filters are ready for published experiences.
- Interactive Three.js avatar preview, preference toggles and account-backed avatar preference storage.
- Creator Studio with an idea-planning interface and manual workspace modules.
- Community, account, wallet and safety navigation foundations.
- PWA web-app manifest and GitHub Actions build workflow.
- Product roadmap and security baseline in `docs/`.
- BOBUX remains a roadmap concept; Premium is intentionally excluded.

## Run locally

```bash
npm install
npm run dev
npm run build
```

## Local development

1. Start PostgreSQL with `docker compose up -d db`.
2. In `server/`, copy `.env.example` to `.env`, then install dependencies with `npm install`.
3. Run `npx prisma migrate dev --name init` and `npm run dev` in `server/`.
4. In the repository root, copy `.env.example` to `.env`, run `npm install`, then `npm run dev`.
5. Open the Vite URL shown in the terminal.

The frontend API client defaults to `http://localhost:4000`; configure `VITE_API_BASE_URL` if your API uses another address.

## Honest implementation status

This is a working foundation, not a production multiplayer platform. The community game catalog intentionally starts empty; there are no fake published experiences. The avatar workshop uses an interactive Three.js character preview and saves preference data to the account, but full clothing/body editing and production rig/animation tools remain future work. Registration, sign-in, session handling, avatar preferences, favorite IDs and creator project drafts have API foundations. AI generation, scene editing, full cloud asset saves, safe scripting runtime, publishing, server allocation, multiplayer, friends, messaging, marketplace and BOBUX transactions still require implementation and security testing.

## Planned architecture

- Client: React + TypeScript; Three.js for original 3D worlds and avatar rigs.
- API: typed backend service with PostgreSQL for users, projects, inventory, entitlements and audit logs.
- Realtime: WebSocket gateway for presence, chat and multiplayer coordination.
- Assets: object storage with upload validation, moderation scanning, quotas and versioning.
- Safety: server-authoritative gameplay and currency, role-based access, rate limits, reporting, blocking and audit trails.

See [Platform Roadmap](docs/PLATFORM_ROADMAP.md) and [Security Baseline](docs/SECURITY_BASELINE.md).

Never commit API keys, passwords, private keys or access tokens. Configure secrets through deployment environment settings.
