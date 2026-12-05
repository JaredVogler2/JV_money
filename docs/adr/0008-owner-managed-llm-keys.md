# ADR 0008 • Owner-managed LLM credentials

Status — Accepted by the owner on December 5, 2026. [ADR 0009](0009-invite-only-workspaces.md) extends this decision to individual workspaces and supersedes the single-owner access model. Implement in Phase 09 after the preceding gates.

Let each member add, replace and remove their own OpenAI and Anthropic API keys in Settings → AI. Require active workspace membership, fresh reauthentication, a stable production HTTPS origin, strict input validation, CSRF protection and rate limits. Enable real credential operations only on the reviewed invite-only production runtime in `APP_MODE=live`. Live banking can stay disabled. Keep demo, sandbox, preview, local and CI credential-free for LLMs.

The application stores only ciphertext and encryption metadata in PostgreSQL. Bind authenticated encryption to workspace, provider, environment and credential purpose. Use a versioned LLM vault key distinct from the DB credentials and bank token key, supplied via the production secret store or managed KMS with workload identity. Adding provider keys requires no change to Vercel secrets or redeployment. The runtime can decrypt a selected credential for its intended provider, so protecting the runtime and its key access is still necessary.

Only the member's write request transmits the key from the browser to the app. Keep keys out of client readback, browser storage, caches, URLs, logs, tracing, monitoring and build artifacts. Show configuration status only. Keep AI Off until the member opts in to a configured provider. Removing the selected credential turns AI Off. Track credential changes with metadata-only audit events and document upstream revocation, backup expiry and encryption key rotation. No schema changes or credential inputs are part of the Phase 01 demo.

This supersedes the master contract's previous Vercel environment-variable setup for individual LLM provider keys. Banking credentials and live banking approval keep their existing rules.

[Master contract](../../prompt_build_series/00_MASTER_CONTRACT.md) · [Phase 09](../../prompt_build_series/09_LLM_PROVIDERS.md)
