# JV Money

JV Money is a budgeting assistant in development. The shareable demo uses fictional balances and transactions to show Today, Ask, Activity, Plan and Settings. It runs in your browser with no sign-in or API keys. The planned production app gives each invited member a private workspace for their own banking and AI settings. See the [approved enrollment and isolation design](docs/adr/0009-invite-only-workspaces.md).

## Try the demo

Open [finance.jaredvogler.com](https://finance.jaredvogler.com/) on your computer or phone. To add it to your phone’s Home Screen, open that same URL in Safari on iPhone or Chrome on Android and follow the [public setup guide](https://finance.jaredvogler.com/get-the-app/setup).

## Run locally

The [GitHub repository](https://github.com/JaredVogler2/JV_money) stays private. To run the source, first accept the repository owner’s GitHub invitation. Anyone with the hosted demo URL can use the demo without GitHub access.

Use Node.js 24 LTS and npm. If you use nvm, run `nvm use` from the repository to select the version in `.nvmrc`. The default demo needs no application credentials or environment file.

```sh
npm ci
npm run dev
```

Open [the local demo](http://localhost:3000). Copy `.env.example` to `.env.local` if you want to set the safe defaults explicitly.

| Path                 | Purpose                                                     |
| -------------------- | ----------------------------------------------------------- |
| `/`                  | Today shows synthetic balances and the next payday.         |
| `/ask`               | Preview the question and response experience.               |
| `/activity`          | Review synthetic transactions.                              |
| `/plan`              | Review the sample forecast and commitments.                 |
| `/settings`          | Review the demo configuration and planned integrations.     |
| `/sign-in`           | Public signed-out placeholder for invitation-only accounts. |
| `/get-the-app/setup` | Read the public phone and self-hosting instructions.        |
| `/api/demo/summary`  | Read the synthetic summary as JSON.                         |

## Configuration

| Variable                | Default                 | Phase 01 behavior                                                                                                                   |
| ----------------------- | ----------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `APP_MODE`              | `demo`                  | `demo` serves synthetic fixtures. `sandbox` disables the demo data routes and shows the signed-out placeholder. `live` is rejected. |
| `LIVE_BANKING_ENABLED`  | `false`                 | Setting `true` fails configuration validation.                                                                                      |
| `APP_ORIGIN`            | `http://localhost:3000` | Configured application origin.                                                                                                      |
| `APP_SOURCE_REPOSITORY` | JV Money on GitHub      | Optional GitHub HTTPS repository URL for the app’s source link.                                                                     |
| `OWNER_USER_ID`         | Unset                   | Legacy Phase 01 placeholder. Phase 03 replaces it with server-side membership.                                                      |
| `APP_TIME_ZONE`         | `America/New_York`      | Default local calendar time zone.                                                                                                   |
| `APP_CURRENCY`          | `USD`                   | Currency for integer-cent amounts.                                                                                                  |
| `AI_MODE`               | `none`                  | External model calls are disabled.                                                                                                  |

Use synthetic data in local development, previews and CI. Managed authentication, storage, banking and model connections are later phases. In Phase 09, each invited member will add and manage their own OpenAI and Anthropic keys in Settings → AI after production release. The app will store them encrypted on the server. Vercel will need the vault encryption key or a managed key service identity, with no individual LLM provider keys in its environment settings. See the [approved architecture decision](docs/adr/0008-owner-managed-llm-keys.md).

The [self-hosting guide](docs/self-hosting.md) covers cloning, local startup and the settings to use if you host your own HTTPS copy.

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
