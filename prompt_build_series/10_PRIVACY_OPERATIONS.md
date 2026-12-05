# 10 | Privacy, disconnect, recovery and monitoring

You are implementing JV Money in this repository. Read `prompt_build_series/00_MASTER_CONTRACT.md`, the relevant operator guides and `BUILD_STATE.md`. Follow all working rules. Do not start later phases or use live financial data.

## Objective
Make revocation, deletion, security monitoring and operational recovery first-class.

## Implement
- Settings show linked institution, consent state, data freshness, account scope, masking, AI privacy controls, retention, last successful sync, disconnect and delete. For sensitive actions require fresh owner reauthentication and explicit confirmation.
- Disconnect: mark connection disabled first, stop jobs/queries, call /item/remove (retry durable if failed), revoke bank consent manually through Chase if needed; report confirmed vs pending revocation accurately. Purge vault and local derived data after verified revocation, or retain encrypted token only as long as necessary for retry and provide documented manual revocation path. Delete linked snapshots/transactions/recurrences/forecast/chat based on selected scope; do not falsely promise immediate deletion from managed backups. Disable AI and remove settings on full deletion; separate auth account removal last. 
- Create emergency kill switch: disable live flag and scheduled jobs, deny live endpoints, revoke sessions, rotate Plaid secret/API keys and DB credentials, revoke Item/Chase authorization, review audit metadata, restore only sanitized snapshots in isolated environment. Key rotation for AES-GCM with key version and authenticated re-encryption; incident runbook documents which credentials affect what.
- Add metadata-only event log (type, success, timestamp, opaque request ID), retention and alert policy; no bodies, balances, model prompts, merchant names or auth headers. Validate redaction in provider/DB/server errors; disable optional third-party analytics, session replay and production traces containing sensitive data. 
- Security review checklist: dependency audit, secret scanning (including git history), authz/IDOR, CSRF, SSRF, XSS, CSP, webhook replay, rate limits, cache, preview isolation, environment flags, backup restore, cron auth, owner recovery and billing cap. Threat model stolen phone, compromised Vercel/GitHub/DB account, malicious dependency and external provider access. Document risk acceptance and external security review requirement for live.

## Verification
Sandbox revocation tests, failed revoke and retry, purged data and no lingering jobs, old session denied, restore backup only into isolated test environment, audit redaction, key rotation/wrong AAD, secret scan, malicious input and access control.

## Exit gate
Owner can stop data access and understand residual data/backup limitations. Security blockers explicitly tracked; no live enablement.

Return a concise report: changed files, actual test results, screenshots or synthetic examples where applicable, decisions and blockers, and exact owner actions required next. Update BUILD_STATE.md. No secret values in any report.
