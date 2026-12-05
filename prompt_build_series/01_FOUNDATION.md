# 01 | Foundation and demo-first scaffold

You are implementing JV Money in this repository. Read `prompt_build_series/00_MASTER_CONTRACT.md`, the relevant operator guides and `BUILD_STATE.md`. Follow all working rules. Do not start later phases or use live financial data.

## Objective
Create a maintainable, deployable scaffold with complete demo-mode navigation and a clear engineering contract.

## Implement
- Initialize Next.js App Router, strict TypeScript, Node runtime, package manager lockfile, ESLint, formatting, Vitest and Playwright. Use stable versions confirmed in docs. Configure env validation, server-only modules, gitignore, .env.example (names and safe placeholders only), .nvmrc and README.
- Suggested structure: app/(public), app/(private), app/api, components/ui, domain/money, domain/forecast, server/auth, server/db, server/banks, server/ai, server/security, tests/fixtures, docs/adr. Keep domain pure and dependency-free.
- Define APP_MODE, LIVE_BANKING_ENABLED, APP_ORIGIN, time zone, currency and AI mode. The Phase 01 scaffold has a legacy OWNER_USER_ID config placeholder. Phase 03 replaces it with verified membership and an operator bootstrap subject. Validate production flags and reject live outside production; nonlive may use fixtures.
- Define interfaces for normalized accounts, balances, transactions, commitments, forecast, provider adapters, model adapters, response DTOs and errors. Use runtime validation and typed money. Add a synthetic scenario generator with deterministic clock and fake IDs.
- Create shell navigation, signed-out placeholder, demo screens and fixture-driven routes. Do not add live bank access or auth bypass in production. Add CI for install, lint, typecheck, tests and build; synthetic only.
- Write ADRs for stack, data minimization, auth, provider abstraction, no-payment scope, deterministic finance engine and AI-off default. 

## Verification
Clean install, typecheck, unit tests, production build with demo config; CI doesn't need secrets. Test invalid APP_MODE, LIVE flags and browser import of server modules. Verify no leaked env values in build output.

## Exit gate
A clean clone runs demo with documented commands. No financial data or API key required. No live deployment.

Return a concise report: changed files, actual test results, screenshots or synthetic examples where applicable, decisions and blockers, and exact owner actions required next. Update BUILD_STATE.md. No secret values in any report.
