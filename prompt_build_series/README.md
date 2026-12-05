# JV Money | Implementation playbook

JV Money is an invite-only, iOS-inspired financial assistant designed for Vercel. Each invited user has a private workspace for their own bank connections, budget and optional AI credentials. The operator manages invitations and access status. AI starts off. Phase 09 defines how users can add, replace or delete their own OpenAI and Anthropic credentials in the approved production app after reauthentication.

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
| 3 | [03_AUTH_SECURITY.md](03_AUTH_SECURITY.md) | Invite-only sign-in, membership and user isolation |
| 4 | [04_DATA_MODEL.md](04_DATA_MODEL.md) | Data model and bank-provider abstraction |
| 5 | [05_PLAID_CHASE.md](05_PLAID_CHASE.md) | Plaid Sandbox and Chase OAuth |
| 6 | [06_SYNC_RECONCILIATION.md](06_SYNC_RECONCILIATION.md) | Transaction sync and data quality |
| 7 | [07_CASHFLOW_ENGINE.md](07_CASHFLOW_ENGINE.md) | Deterministic affordability and forecasting |
| 8 | [08_INSIGHTS.md](08_INSIGHTS.md) | Trends, obligations and paycheck intelligence |
| 9 | [09_LLM_PROVIDERS.md](09_LLM_PROVIDERS.md) | Per-user OpenAI and Anthropic credentials and AI-off mode |
| 10 | [10_PRIVACY_OPERATIONS.md](10_PRIVACY_OPERATIONS.md) | Privacy, disconnect, recovery and monitoring |
| 11 | [11_VERCEL_RELEASE.md](11_VERCEL_RELEASE.md) | Deployment, test gates and live activation |

## HTML operator guides
- [Start and architecture](guides/index.html)
- [Chase & Plaid setup](guides/01-chase-plaid.html)
- [Vercel, database and authentication](guides/02-vercel-auth.html)
- [Manage OpenAI and Anthropic credentials](guides/03-ai-providers.html)
- [Release gate, recovery and cost controls](guides/04-release-and-recovery.html)

Use the guides as specifications for the numbered implementation phases. Review each phase’s status before following production setup steps. Keep the repository private and use synthetic inputs in demos, previews, local development and CI. Verify that the production app opens to sign-in for signed-out visitors before sharing its link. Enrollment requires an invitation. Enter provider API keys only in the released app in `APP_MODE=live` at its stable production HTTPS origin. You can leave `LIVE_BANKING_ENABLED=false`.
