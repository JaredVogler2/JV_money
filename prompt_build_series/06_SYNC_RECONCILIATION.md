# 06 | Transaction sync and data quality

You are implementing JV Money in this repository. Read `prompt_build_series/00_MASTER_CONTRACT.md`, the relevant operator guides and `BUILD_STATE.md`. Follow all working rules. Do not start later phases or use live financial data.

## Objective
Make account data reliable before relying on it for financial decisions.

## Implement
- /transactions/sync cursor pagination: fetch added, modified, removed; preserve starting cursor on mutation-during-pagination error and restart from it; transactional apply and advance cursor only after all pages validated. Deduplicate by connection/provider IDs, pending-to-posted linkage and provider removal events; use a per-item lock or durable job lease and idempotent retries. Never overwrite a newer cursor with older work.
- Webhook endpoint verifies Plaid-Verification JWT ES256, fetches JWK via documented endpoint, validates key/iat/body SHA-256 using raw bytes and approved library, rejects invalid/expired/replay as appropriate. Allow only relevant events for a known Item. After signature verification, resolve the workspace from the server’s provider integration, environment and Item mapping. Enqueue jobs with that workspace and internal connection ID. Acknowledge promptly. On each worker attempt recheck active membership, connection state and workspace binding before processing with a safe lock and bounded work. Never derive workspace authority from webhook input. Handle consent revoked/ITEM_LOGIN_REQUIRED and stale feeds.
- Keep last successful transaction and balance refresh separately; retrieve fresh /accounts/balance/get on affordability query subject to throttling/cost and explicit timeout. Use available balance if appropriate; null/unknown pending treatment -> UNKNOWN rather than assume current available. Preserve provider as-of time and request time. Transactions refresh optional and async (not guaranteed instantaneous); display pending/error and allow manual refresh. No repeated expensive polls, backoff.
- Reconcile cash/card accounts and pending/posting: avoid subtracting pending debit already reflected in available balance; avoid counting pending deposits not available; avoid counting card purchases plus card payment twice in budget and forecast. Transfer pairing and refunds tested; never silently drop uncertain transfers. Retain both raw direction mapping and canonical signed cents without storing raw full payload.
- Add sync status dashboard, retries, metadata-only logs, test cron auth and no caching. Enforce data age thresholds configurable with conservative defaults (balance 5 min target for YES, transactions 24h, stricter if known missing changes); explain limitations.

## Verification
Fixtures: duplicate webhook, modified/removed/pending replacement, sync mutation restart, crash before cursor commit, overlapping worker, null available balance, expired consent, delayed transaction, timeout, credits/refunds/card payment/transfer, invalid signatures, wrong-workspace jobs, jobs after suspension and unknown Item. Verify no token or raw payload logged.

## Exit gate
Transaction and balance snapshots demonstrably reconcile, stale or incomplete sources block confident YES.

Return a concise report: changed files, actual test results, screenshots or synthetic examples where applicable, decisions and blockers, and exact owner actions required next. Update BUILD_STATE.md. No secret values in any report.
