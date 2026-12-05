# 03 | Authentication and security boundaries

You are implementing JV Money in this repository. Read `prompt_build_series/00_MASTER_CONTRACT.md`, the relevant operator guides and `BUILD_STATE.md`. Follow all working rules. Do not start later phases or use live financial data.

## Objective
Build owner-only authentication before connecting any financial service.

## Implement
- Integrate Clerk Next.js SDK per current docs; development and production instances separate. Use invite-only account bootstrap, require verified owner identity, pin immutable Clerk user ID to OWNER_USER_ID on server (not email alone); fail closed absent owner configuration. Passkeys preferred, MFA/reverification for sensitive changes; verify features/plan and secure account recovery. No homemade password system or public sign-up.
- Enforce auth at page loaders AND each server API, data access function, and mutation; no reliance on client UI or middleware alone. Build requireOwner() with server-derived subject and owner-scoped database lookups. Protect CSRF on browser mutations, validate Origin, use secure cookies and short session/reverification policy; strict rate limiting and content types. Make the server-side fresh-owner check reusable for Phase 09 AI key add, replace and remove operations.
- Signed-out landing shows no data. Separate demo environment; production no fixture/auth bypass. Authenticated bank callbacks allow only exact expected origin and narrowly defined flow state. No secrets in NEXT_PUBLIC_* except documented publishable key. No private data in static HTML, Next.js caching, URL query or server-rendered public page.
- Set CSP using reviewed Clerk/Plaid allowances; prevent clickjacking where compatible, HSTS in production, Referrer-Policy no-referrer for sensitive routes; disable telemetry containing user data; privacy-safe audit events. Configure secret scanning and dependency audit CI; protect main and previews.

## Verification
Unauthenticated/wrong-owner/replayed mutations denied; attempt direct API access, forged IDs, cross-origin request, cross-environment owner session and stale session; assert no cache of protected responses. Verify allowlist and owner-only behavior in actual development auth.

## Exit gate
No financial routes accessible without verified owner; no fallback auth. Record any plan/cost or recovery limitations as live blockers.

Return a concise report: changed files, actual test results, screenshots or synthetic examples where applicable, decisions and blockers, and exact owner actions required next. Update BUILD_STATE.md. No secret values in any report.
