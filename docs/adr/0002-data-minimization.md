# ADR 0002 • Data minimization

Status — Accepted for Phase 01.

Use synthetic fixtures with fake identifiers and a deterministic clock for the demo and tests. Keep runtime configuration in server-only code. Expose only the fixture fields required by the demo screens and summary endpoint.

For later phases, store only the fields needed for the owner's budget, forecast, reconciliation and operational recovery. Require owner scoping for financial queries. Keep provider tokens in an authenticated encrypted server-side vault and keep financial responses private and non-cacheable. Browser storage and offline caches are reserved for nonfinancial UI and static assets. Keep financial data, tokens and secrets out of agent context, diagnostics and build artifacts. [Master contract](../../prompt_build_series/00_MASTER_CONTRACT.md)
