# Security Baseline

This document is a checklist for the backend milestone; the current frontend does not yet implement these controls.

- Hash passwords with a modern password-hashing algorithm (Argon2id preferred); never store plaintext passwords.
- Use secure, HttpOnly, SameSite cookies for browser sessions; rotate sessions after authentication and privilege changes.
- Validate every request on the server and authorize every object access against its owner/role.
- Rate-limit login, recovery, chat, publishing, uploads and economy endpoints.
- Keep game simulation, inventory, purchases, rewards and BOBUX balances server-authoritative.
- Use an append-only transaction ledger for currency; never trust client-supplied balances or prices.
- Isolate creator scripts in a constrained runtime with CPU, memory, network and execution-time limits.
- Scan and moderate uploaded assets; enforce file type, size, quota and ownership checks.
- Provide reporting, blocking, privacy controls, moderation audit logs and an appeal path.
- Store secrets only in deployment secret storage; never commit credentials or tokens.
- Add automated tests for IDOR, privilege escalation, replay, injection, spam and transaction races.
