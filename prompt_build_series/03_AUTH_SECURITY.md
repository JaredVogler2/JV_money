# 03 | Authentication and security boundaries

You are implementing JV Money in this repository. Read `prompt_build_series/00_MASTER_CONTRACT.md`, the relevant operator guides and `BUILD_STATE.md`. Follow all working rules. Do not start later phases or use live financial data.

## Objective
Build invitation-only access, one private workspace per member and operator controls for enrollment before connecting any financial service.

## Implement
- Configure separate Clerk development and production instances in Invite-only mode. Verify supported sign-in, verified email, passkey/MFA, reverification and recovery features. Use provider-managed sign-in and invitation acceptance at the app origin. Prevent open sign-up and any bypass through direct URLs or alternate identity providers. Use no custom password storage.
- Bootstrap the operator from an immutable, server-configured Clerk subject. Require fresh reauthentication to issue or revoke an invitation or suspend access. Send invitations only on explicit operator action. Bind a short-lived, single-use invitation to the intended verified recipient and trusted Clerk acceptance metadata. Reject expired, revoked, replayed or mismatched invitations and make acceptance idempotent. Keep invitation secrets out of logs and analytics. Operator views expose enrollment status and minimal contact metadata only.
- Introduce a minimal persistent PostgreSQL membership directory and typed migration in this phase. Map the immutable verified Clerk subject to one immutable internal workspace ID per environment. Atomically provision one active membership at valid invitation acceptance. Store lifecycle status server-side and never use email as a data-access identity. Replace the Phase 01 OWNER_USER_ID placeholder as an access concept.
- Implement a server-only `requireWorkspace()` boundary. Derive workspace identity from the verified session and active membership for each protected page, API, action and scoped data access operation. Validate Origin, CSRF, request content type and bounded schema on browser mutations. Separate operator authorization from member authorization. Reverify members for bank linking, key and consent changes, and other sensitive operations.
- Revoking an invitation prevents acceptance. Suspending an accepted member denies subsequent private requests, revokes their active sessions and blocks subsequent provider jobs and calls for that workspace. Define recovery and reactivation without reassigning identity or financial records. No operator impersonation route.
- Serve signed-out pages without fixture or private data on the production app. Keep the demo separate. Set CSP, anti-framing, HSTS and referrer policies as applicable. Use private no-store responses and redacted auth audit events. Production app sign-in must work at its stable HTTPS domain while previews keep separate platform access controls.

## Verification
Use at least two invited synthetic members, a nonmember, a suspended member and the operator. Test valid invitations, wrong recipient, expired/revoked links, replay and simultaneous acceptance. Test anonymous and cross-member route and API access, forged workspace IDs, operator access to another workspace, CSRF, cross-environment sessions, stale reauthentication and reuse of a suspended session. Confirm signed-out and protected responses expose no private data and persist no credentials in browser storage.

## Exit gate
Invitation, sign-in and revocation work through the normal app entry points. Protected routes require active membership and derive the workspace on the server. Review the auth deployment and recovery behavior before any real connections.

Return a concise report: changed files, actual test results, screenshots or synthetic examples where applicable, decisions and blockers, and exact owner actions required next. Update BUILD_STATE.md. No secret values in any report.
