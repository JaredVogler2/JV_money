# Build state

## Public setup guide fix

The Get the app screen now opens a same-origin setup guide at `/get-the-app/setup`. Visitors can read the setup steps and view the local commands before obtaining GitHub access. The separate source link still requires an invitation to the private repository. The combined demo passed formatting, lint, the production build and type checking, 38 unit tests, 14 Chromium tests and the synthetic build artifact scan.

## Phase 02 • Demo sharing and phone installation

The demo provides a Get the app page for adding the hosted web app to an iPhone or Android Home Screen and running a separate copy from GitHub. The owner approved direct public access to the synthetic demo at `finance.jaredvogler.com` and `jv-money-demo.vercel.app`. The source repository stays private with GitHub invitations. [Setup guide](docs/self-hosting.md)

The web app uses a standalone manifest and local icons. It has no service worker or offline financial data. All financial values are fixtures, and preview protection stays separate from public production demo access. The shareable-demo work does not complete the full Phase 02 UI gate.

Verification passed for formatting, lint, 38 unit tests, 12 desktop and mobile Chromium tests, the production demo build and the build output scan. Chromium checked the source links, 320px layout, manifest, icon dimensions and absence of offline demo data storage. Physical-device installation still needs manual verification.

## Invite-only account requirements update

[ADR 0009](docs/adr/0009-invite-only-workspaces.md) records the owner’s approval for invite-only personal workspaces. The revised contract, phase prompts and operator guides cover invitation acceptance, member suspension, workspace-scoped data and jobs, separate member-owned LLM keys, and direct app sign-in after the release checks. Phase 01 Settings and the signed-out screen describe the invitation-only design.

Phase 03 implements actual invitations, authentication and a workspace membership directory. Phase 04 applies workspace isolation to the financial schema. This update uses synthetic data and introduces no migrations or deployment changes. The shareable-demo portion of Phase 02 is implemented. The remaining Phase 02 checks precede Phase 03.

Formatting, lint, strict TypeScript, 30 unit tests, eight desktop and mobile Chromium tests, and a production demo build passed. Next.js rejected a client import of server-only configuration, and the build artifact scan found no synthetic owner identifier. HTML structure and local documentation links passed.

## Owner-approved LLM requirements update

[ADR 0008](docs/adr/0008-owner-managed-llm-keys.md) revises the master contract and the operator guides. Phase 01 Settings explains owner-managed OpenAI and Anthropic keys and keeps AI Off with no credential entry. Phase 09 implements the verified-owner workflow and encrypted vault after the prerequisite gates. This update introduces no migrations, infrastructure secrets, or deployment changes.

The update passed formatting, lint, strict type checking, 30 unit tests, eight Chromium tests and a production demo build. Next.js rejected the client import of the server-only environment module, and the build scan found no synthetic owner identifier. The updated Settings screen loaded in the Cloud preview. The HTML operator guides passed nesting and local-link checks.

## Phase 01 • Foundation and demo-first scaffold

The credential-free demo foundation passed the Phase 01 technical gate. Owner review is the next gate.

### Scope

- Next.js App Router with strict TypeScript, Node.js runtime and npm lockfile.
- Synthetic Today, Ask, Activity, Plan and Settings screens, plus a signed-out placeholder and synthetic summary endpoint.
- Server-side configuration validation and fail-closed mode selection. Only demo serves fixture data. Sandbox renders the signed-out placeholder. Phase 01 rejects live mode and the live banking flag.
- Pure TypeScript financial types, schema-validated demonstration DTOs and deterministic synthetic fixtures.
- ESLint, Prettier, Vitest, Playwright and synthetic-only CI.

### Paths

| Path                                                                         | Change                                                                         |
| ---------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| `app/`, `components/`                                                        | App Router, demo shell, five tabs, signed-out placeholder and demo API.        |
| `domain/`, `tests/fixtures/`                                                 | Money and forecast contracts, adapter types and repeatable synthetic scenario. |
| `server/`, `.env.example`                                                    | Server-only demo logic and server configuration boundary.                      |
| `tests/`, `playwright.config.ts`, `vitest.config.mts`, `.github/workflows/`  | Unit tests, browser tests and CI.                                              |
| `package.json`, `package-lock.json`, `.nvmrc` and root tooling configuration | Pinned toolchain and repeatable build.                                         |
| `README.md`, `docs/adr/`                                                     | Setup and architecture decisions.                                              |

There are no database migrations in Phase 01. Phase 04 provides the data model and persistence.

### Verification

Local startup uses `npm ci` and `npm run dev`. The following checks ran with Node.js 24.22.3 and synthetic data.

| Check                                                                          | Evidence                                                                                                                                                                                                     |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Clean install using `npm ci`                                                   | Passed. npm installed 378 packages from the lockfile.                                                                                                                                                        |
| Format and lint using `npm run format:check` and `npm run lint`                | Passed. Prettier reported no formatting issues and ESLint exited with zero warnings.                                                                                                                         |
| Typecheck using `npm run typecheck`                                            | Passed. Strict TypeScript reported no errors.                                                                                                                                                                |
| Unit tests using `npm test`, including invalid modes and flags                 | Passed. 30 tests in two files, including calendar boundaries, fixture validation and fail-closed config cases.                                                                                               |
| Production demo build using `npm run build`                                    | Passed. Turbopack compiled successfully and the App Router emitted all five demo tabs, sign-in and the synthetic JSON route.                                                                                 |
| Chromium navigation using `npm run test:e2e`                                   | Passed. Six Playwright tests covered desktop and mobile navigation, balance masking and no-store API responses.                                                                                              |
| Rejected client import using `node tests/e2e/verify-server-only.mjs`           | Passed. Next.js rejected the client import of the actual server-only environment module.                                                                                                                     |
| Synthetic owner identifier scan using `node tests/e2e/verify-build-output.mjs` | Passed. The synthetic owner subject did not appear in any .next build artifact.                                                                                                                              |
| Production sandbox and invalid-mode smoke                                      | Passed. Sandbox redirected all five private tabs to sign-in and returned a no-store 404 for the demo API. Unknown and live configurations returned HTTP 500 for Today and the demo API without fixture data. |
| Chromium viewport sweep                                                        | Passed. Six pages at 320, 390, 430 and 1440 CSS pixels showed no horizontal overflow or hydration errors and returned no-store responses.                                                                    |

The npm registry audit reported zero vulnerabilities. ESLint 9 is the newest major supported by the React, accessibility and import plugins in this Next.js ESLint preset. npm flags ESLint 9 as unsupported upstream.

### Architecture decisions

- [App Router and Node.js](docs/adr/0001-stack.md)
- [Data minimization](docs/adr/0002-data-minimization.md)
- [Managed owner authentication](docs/adr/0003-owner-authentication.md)
- [Bank provider adapters](docs/adr/0004-bank-provider-adapter.md)
- [Read-only financial scope](docs/adr/0005-read-only-scope.md)
- [Deterministic affordability](docs/adr/0006-deterministic-affordability.md)
- [AI disabled by default](docs/adr/0007-ai-off-default.md)

### Limitations and next gate

The forecast and Ask screens illustrate the product with synthetic examples. Managed auth, persistence, Plaid linking, transaction reconciliation, the affordability engine, model adapters and production release are future gates. Phase 01 supports local and controlled synthetic previews.

The owner reviews Phase 01's diff, verification results and synthetic demo before proceeding to [Phase 02 • iOS-native visual experience](prompt_build_series/02_IOS_UI.md). No credentials or paid services are required for that review.
