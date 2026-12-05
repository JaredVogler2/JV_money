# ADR 0003 • Managed owner authentication

Status — Superseded by [ADR 0009](0009-invite-only-workspaces.md) before Phase 03. This record describes the original single-owner decision.

Use Clerk with invite-only enrollment. Match the verified session's immutable subject against the server-side `OWNER_USER_ID` on every private financial route. Require fresh reverification for designated sensitive operations. Use separate auth instances for development and production. Verify actual passkey and MFA availability in the owner’s plan before live release. [Clerk authentication options](https://clerk.com/docs/guides/configure/auth-strategies/sign-up-sign-in-options) · [Clerk reverification](https://clerk.com/docs/guides/secure/reverification) · [Clerk pricing](https://clerk.com/pricing)

Phase 01 exposes a signed-out placeholder. Its demo routes serve synthetic data, and the sandbox setting denies access to the demo data endpoint. Owner subject checks and production authentication tests belong to Phase 03. [Vercel and auth operator guide](../../prompt_build_series/guides/02-vercel-auth.html)
