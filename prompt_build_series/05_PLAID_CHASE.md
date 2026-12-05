# 05 | Plaid Sandbox and Chase OAuth

You are implementing JV Money in this repository. Read `prompt_build_series/00_MASTER_CONTRACT.md`, the relevant operator guides and `BUILD_STATE.md`. Follow all working rules. Do not start later phases or use live financial data.

## Objective
Implement Plaid Link and Chase-only OAuth flow in sandbox, with controlled future live enablement.

## Implement
- Read guides/01-chase-plaid.html and current Plaid official docs. Add official Plaid Node SDK and React Link SDK. Server creates link_token via /link/token/create for Transactions only, client_name, US/en, stable opaque member ID derived server-side from the workspace, exact HTTPS redirect_uri, signed webhook URL. Balance is accessed via /accounts/balance/get on a Transactions Item, not requested as standalone Link product. Do not initialize Auth, Identity, Transfer, Signal, investments or account-number products.
- Sandbox: use Plaid test institution and OAuth simulation, synthetic data only. Institution IDs discovered/verified from current institution data or explicit operator configuration; do not guess. In live mode allow only verified Chase OAuth; use documented institution filtering/preselection if available and verify institution post-exchange using Item metadata; if unsupported or unexpected, immediately revoke Item and do not import. Require bank-hosted OAuth flow, stop credential collection/embedded login; if it cannot be reliably enforced, block live release.
- POST /api/banks/link-token (active member + fresh reauth), /api/banks/exchange (authenticated, CSRF, one-time link attempt bound to session/workspace/environment, no access token in response); callback /connect/oauth resumes Link with receivedRedirectUri and same short-lived link token tied to the initiating workspace and session server-side. Allow mobile Safari and standalone PWA redirect tested; use no persistent browser token storage. Avoid URL/log exposure, referrer leakage and token replay. Handle cancel, timeout, item-login-required and repair/update mode; no real linking by agent.
- On success exchange via /item/public_token/exchange server-side, validate returned Item institution, encrypt access token, retrieve allowed account metadata, initial sync, display connection status. Do not trust client-reported accounts; enforce selected account IDs and eligibility. Keep provider integration, environment and Item identifiers unique so webhook routing cannot cross workspaces. Reject a mismatched Item without disclosing another member’s enrollment.
- Add disconnect /item/remove path early and Chase-side revoke instructions. Separate Sandbox and Production keys/environment/DB, no real data in development. Trial eligibility/product approval must be manually confirmed.

## Verification
Mock SDK requests verify only Transactions, redirect, active member and matching workspace; exercise Sandbox connection and OAuth reinit if keys supplied directly to test environment by operator, otherwise mock and mark real sandbox blocked. Test duplicate/replay, using one member’s Link attempt in a second workspace, wrong institution, cancellation, revoked session, exchange failure and token redaction. Confirm the intended invited-member use with Plaid before release.

## Exit gate
Chase integration exists but live flag remains false; Sandbox end-to-end evidence or explicit unresolved dependency. No direct Chase API keys requested.

Return a concise report: changed files, actual test results, screenshots or synthetic examples where applicable, decisions and blockers, and exact owner actions required next. Update BUILD_STATE.md. No secret values in any report.
