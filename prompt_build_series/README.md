# JV Money — Build series

A private, iOS-inspired personal cash-flow assistant, starting with Chase. This folder is the implementation handoff, not the finished application. Read `00_MASTER_CONTRACT.md` and `guides/index.html` first. Execute numbered prompts in order, one per coding-agent session; preserve the shared contract, test each stage, and commit only reviewed code. Never supply real bank credentials, tokens, or transaction exports to an agent. The final production connection is an explicit owner-only action after the release gate.

The owner needs a private GitHub repository, a Vercel account, a PostgreSQL database, an authentication provider, and a Plaid developer account. Actual live data is not required to implement or test the app. All live integration stays disabled until explicitly authorized.
