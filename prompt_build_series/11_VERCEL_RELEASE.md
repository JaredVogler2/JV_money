# 11 | Deployment, test gates and live activation

You are implementing JV Money in this repository. Read `prompt_build_series/00_MASTER_CONTRACT.md`, the relevant operator guides and `BUILD_STATE.md`. Follow all working rules. Do not start later phases or use live financial data.

## Objective
Prepare Vercel production release and a strictly owner-operated Chase activation procedure.

## Implement
- Read all HTML operator guides; verify current Vercel plan limits for functions/cron/deployment protection and stable domain, Plaid Trial eligibility and Chase OAuth coverage, Clerk passkey/MFA costs, DB retention and AI billing. Document actual selected plans/costs and alternatives; no purchase or production deployment by agent. 
- Configure project import instructions for private repo, Node runtime and regional DB proximity, stable HTTPS origin, auth callback URLs, Plaid redirect URI, webhook path, cron with CRON_SECRET and durable queue; use Vercel scheduled cadence supported by plan (daily fallback on Hobby if required), manual refresh and webhook jobs; don't assume exact cron timing. Production secret variables separate from preview and local; use Secret type, no NEXT_PUBLIC except approved auth publishable key. Production bank credentials only after gate. 
- Set protection for previews, main review/required checks where plan supports, no live secrets on previews, CI with synthetic fixtures, no data/log export. Protected deployment caveat: verified webhook route must be reachable without interactive auth; verify cryptographic signature; don't globally bypass security. Keep app-level auth even if deployment protected.
- Add runbook and release evidence file: build, test, mobile Safari PWA and Chase OAuth redirect manual smoke (Sandbox first), fresh/stale data behavior, model off/provider parity, auth recovery, disconnect, emergency rollback, retention/backup, secret rotation. CI gates all relevant tests. Require owner review of the exact commit before configuring production secrets. Include LLM vault setup, owner reauthentication, add/replace/remove, provider revocation and rollback. For LLM credential storage, configure the dedicated vault encryption key or a managed KMS identity in hosting. The owner enters OpenAI and Anthropic keys in the app after release.
- Stage production with APP_MODE=demo/LIVE_BANKING_ENABLED=false and independent production auth; configure owner, complete passkey/recovery and verify unauthorized requests. If provider supports, test Sandbox in distinct staging project/origin; no real credentials. The owner may release the authenticated production runtime with `APP_MODE=live` and `LIVE_BANKING_ENABLED=false` after the applicable release checklist. Optional AI setup there uses Settings → AI and does not require bank access. Bank activation remains a separate owner decision. Configure Trial/Production Plaid credentials and the bank token vault key and enable live banking only after the bank checklist and consent. Owner personally completes OAuth at Chase; no password shared. If OAuth or provider policy cannot be verified, stop.
- After owner activation, verify selected accounts, timestamps, initial history and manual reconciliation against bank app; no recommendation until complete. Disconnect/kill switch readily available; revert immediately on any mismatch.

## Verification
Run CI, typecheck, unit/integration/security tests, Playwright and production build with safe config; list manual checks actually unexecuted. Verify Vercel environment isolation and preview no live access; confirm no secrets/data in git.

## Exit gate
Deliver deployable code + release checklist. Live release requires explicit owner action and independent review; do not claim production-ready if tests, plans or security review are incomplete.

Return a concise report: changed files, actual test results, screenshots or synthetic examples where applicable, decisions and blockers, and exact owner actions required next. Update BUILD_STATE.md. No secret values in any report.
