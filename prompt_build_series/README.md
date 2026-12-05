# JV Money | Implementation playbook

**Purpose:** A private, iOS-inspired financial assistant for one owner, hosted on Vercel. Start with Chase, allow additional institutions later. Support OpenAI and Anthropic API keys independently, and work without AI.

## Start here
1. Open [the HTML guide](guides/index.html) in a browser (clone/download the repository; GitHub displays HTML source).
2. Read [the master contract](00_MASTER_CONTRACT.md).
3. Run these prompts sequentially in a coding agent (Kiro, Claude Code, Codex, etc.). Give the agent the repository context, then one prompt at a time. Do not paste secrets or financial exports.
4. Review diffs, tests, screenshots, and the updated BUILD_STATE.md after every phase. Do not accept a claimed pass without evidence.
5. Follow the [production checklist](guides/04-release-and-recovery.html) only after every release gate passes.

| Phase | Prompt | Goal |
|---|---|---|
| 1 | [01_FOUNDATION.md](01_FOUNDATION.md) | Foundation and demo-first scaffold |
| 2 | [02_IOS_UI.md](02_IOS_UI.md) | iOS-native visual experience |
| 3 | [03_AUTH_SECURITY.md](03_AUTH_SECURITY.md) | Authentication and security boundaries |
| 4 | [04_DATA_MODEL.md](04_DATA_MODEL.md) | Data model and bank-provider abstraction |
| 5 | [05_PLAID_CHASE.md](05_PLAID_CHASE.md) | Plaid Sandbox and Chase OAuth |
| 6 | [06_SYNC_RECONCILIATION.md](06_SYNC_RECONCILIATION.md) | Transaction sync and data quality |
| 7 | [07_CASHFLOW_ENGINE.md](07_CASHFLOW_ENGINE.md) | Deterministic affordability and forecasting |
| 8 | [08_INSIGHTS.md](08_INSIGHTS.md) | Trends, obligations and paycheck intelligence |
| 9 | [09_LLM_PROVIDERS.md](09_LLM_PROVIDERS.md) | OpenAI, Anthropic and AI-off mode |
| 10 | [10_PRIVACY_OPERATIONS.md](10_PRIVACY_OPERATIONS.md) | Privacy, disconnect, recovery and monitoring |
| 11 | [11_VERCEL_RELEASE.md](11_VERCEL_RELEASE.md) | Deployment, test gates and live activation |

## HTML operator guides
- [Start and architecture](guides/index.html)
- [Chase & Plaid setup](guides/01-chase-plaid.html)
- [Vercel, database and authentication](guides/02-vercel-auth.html)
- [OpenAI and Anthropic API keys](guides/03-ai-providers.html)
- [Release gate, recovery and cost controls](guides/04-release-and-recovery.html)

These are specifications and instructions, not deployed software. No banking account or live API has been linked. Never commit real credentials, live transaction data or screenshots containing financial information. Keep repository private. Production financial data is not to be used in preview deployments, CI, or coding-agent context. 
