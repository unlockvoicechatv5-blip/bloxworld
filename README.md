# BLOCKVERSE

An original cross-platform community gaming platform for discovering, creating and sharing interactive worlds. BLOCKVERSE has its own identity, interface and assets and is not affiliated with Roblox.

## Current milestone — frontend foundation

- React + TypeScript + Vite application scaffold.
- Responsive clean-white interface with desktop sidebar and mobile navigation.
- Home and Discover pages with experience cards, search, genre filters and local favorites.
- Avatar workshop preview with customization entry points.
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

## Honest implementation status

This is a working frontend foundation, not a production multiplayer platform. Experience cards are showcase content, not live game servers. The avatar is a CSS preview, not the final 3D rig. The idea planner does not call an AI model or persist projects. Authentication, cloud saves, 3D world editor, safe scripting runtime, publishing, server allocation, multiplayer, friends, messaging, marketplace and BOBUX transactions still require backend services and security testing.

## Planned architecture

- Client: React + TypeScript; evaluate Three.js / React Three Fiber for original 3D worlds and avatar rigs.
- API: typed backend service with PostgreSQL for users, projects, inventory, entitlements and audit logs.
- Realtime: WebSocket gateway for presence, chat and multiplayer coordination.
- Assets: object storage with upload validation, moderation scanning, quotas and versioning.
- Safety: server-authoritative gameplay and currency, role-based access, rate limits, reporting, blocking and audit trails.

See [Platform Roadmap](docs/PLATFORM_ROADMAP.md) and [Security Baseline](docs/SECURITY_BASELINE.md).

Never commit API keys, passwords, private keys or access tokens. Configure secrets through deployment environment settings.
