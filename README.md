# JV Money

JV Money is a private, single-owner budgeting assistant in development. The Phase 01 demo shows a synthetic cash position, recent activity, upcoming commitments and the five app tabs. The fixture amounts are examples for reviewing the application.

## Run locally

Use Node.js 24 LTS (`.nvmrc`) and npm. The default demo needs no credentials or environment file.

```sh
nvm use
npm ci
npm run dev
```

Open [the local demo](http://localhost:3000). Copy `.env.example` to `.env.local` if you want to set the safe defaults explicitly.

| Path                | Purpose                                                  |
| ------------------- | -------------------------------------------------------- |
| `/`                 | Today shows synthetic balances and the next payday.      |
| `/ask`              | Preview the question and response experience.            |
| `/activity`         | Review synthetic transactions.                           |
| `/plan`             | Review the sample forecast and commitments.              |
| `/settings`         | Review the demo configuration and planned integrations.  |
| `/sign-in`          | Public signed-out placeholder for the owner access flow. |
| `/api/demo/summary` | Read the synthetic summary as JSON.                      |

## Configuration

| Variable               | Default                 | Phase 01 behavior                                                                                                                   |
| ---------------------- | ----------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `APP_MODE`             | `demo`                  | `demo` serves synthetic fixtures. `sandbox` disables the demo data routes and shows the signed-out placeholder. `live` is rejected. |
| `LIVE_BANKING_ENABLED` | `false`                 | Setting `true` fails configuration validation.                                                                                      |
| `APP_ORIGIN`           | `http://localhost:3000` | Configured application origin.                                                                                                      |
| `OWNER_USER_ID`        | Unset                   | Reserved for server-side owner authorization in Phase 03.                                                                           |
| `APP_TIME_ZONE`        | `America/New_York`      | Default local calendar time zone.                                                                                                   |
| `APP_CURRENCY`         | `USD`                   | Currency for integer-cent amounts.                                                                                                  |
| `AI_MODE`              | `none`                  | External model calls are disabled.                                                                                                  |

Use synthetic data in local development, previews and CI. Managed authentication, storage, banking and model connections are later phases.

## Verify

```sh
npm ci
npm run format:check
npm run lint
npm run typecheck
npm test
npm run build
npx playwright install chromium
npm run test:e2e
```

Run `npm start` after the build to check the production build locally in demo mode. The Playwright suite exercises that build on desktop and mobile Chromium. On a fresh Linux system, use `npx playwright install --with-deps chromium` if Playwright needs browser system dependencies.

The GitHub Actions workflow runs on synthetic data without app secrets. It checks that Next.js rejects a client import of server-only configuration and that a synthetic owner identifier stays out of the production build artifacts.

The [build record](BUILD_STATE.md) tracks gate evidence and limitations. Review Phase 01 before starting [Phase 02](prompt_build_series/02_IOS_UI.md). The [master contract](prompt_build_series/00_MASTER_CONTRACT.md) and [operator guides](prompt_build_series/guides/index.html) cover the full implementation sequence.
