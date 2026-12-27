# BLOCKVERSE Platform Roadmap

## Product principles
- Original identity, original code and original assets; no Roblox branding or copied proprietary content.
- Cross-platform responsive client: desktop creation and mobile-first discovery, with mobile AI-assisted creation planned.
- Safe defaults: privacy-aware profiles, age-appropriate community features, reporting/blocking and moderated communication.
- Server authority for gameplay state, inventory, entitlements and all BOBUX movements.
- Clearly distinguish preview data from live user-generated experiences.

## Milestone A — client foundation (in repository)
- React/TypeScript/Vite scaffold.
- Responsive shell, home, discover, avatar preview, studio entry point, chat and account roadmap.
- Search, genre filters and local favorites.
- CI build workflow.

## Milestone B — identity and persistence
- Backend service, PostgreSQL migrations and typed API contracts.
- Secure signup/login, password hashing, session rotation, account recovery and optional profile settings.
- User-owned projects, avatar settings and favorites persisted server-side.
- Privacy settings, account deletion/export, rate limits and audit trails.

## Milestone C — creator pipeline
- Project model, draft/published states, version history and permissions.
- Asset upload pipeline with type/size limits, malware scanning and moderation review.
- World scene graph, terrain and object tools, asset browser, undo/redo and autosave.
- Sandboxed scripting API; never execute creator code with server privileges.
- AI-assisted mobile flow that creates editable project files, with quotas and review.

## Milestone D — playable worlds
- Original avatar rigs and animation controller.
- Isolated game runtime and server-authoritative simulation.
- Matchmaking, server allocation, reconnect handling and telemetry.
- Abuse prevention, rate limits and resource budgets.

## Milestone E — social and economy
- Friend requests, presence, invitations and moderated messaging.
- Marketplace listing review, purchase entitlements and immutable BOBUX ledger.
- Creator payout/accounting policies only after legal, age and fraud controls are designed.
- Owner and creator roles with least-privilege permissions and auditable moderation actions.

## Release gates
- Automated tests and dependency scanning.
- Accessibility and mobile-device testing.
- Load, latency and reconnect testing.
- Security review of auth, permissions, uploads, runtime isolation and currency ledger.
- Backups, restore drills, monitoring and incident response documentation.
