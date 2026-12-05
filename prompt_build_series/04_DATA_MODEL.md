# 04 | Data model and bank-provider abstraction

You are implementing JV Money in this repository. Read `prompt_build_series/00_MASTER_CONTRACT.md`, the relevant operator guides and `BUILD_STATE.md`. Follow all working rules. Do not start later phases or use live financial data.

## Objective
Build persistent, provider-neutral data access with encrypted token vault and synthetic data.

## Implement
- Add managed PostgreSQL + migrations. Separate schemas/tables: owners/settings, bank_connections (provider, institution, env, state, consent, sync cursor, timestamps), token vault (ciphertext, nonce, key version, AAD binding), accounts (stable internal UUID, provider scoped ID, type, subtype, currency, spending eligibility), balance_snapshots, transactions (unique provider+connection+external ID, pending lineage, posted date, normalized cents, category, minimal merchant label), recurring_candidates, commitments, pay_schedule, budget_rules, sync_jobs, audit_events. Avoid account/routing numbers, raw response JSON, card details and unnecessary PII.
- Use owner foreign keys and owner predicates; composite uniqueness and referential integrity. Store timestamps UTC and bank dates separately. Migrations versioned, repeatable, with dry run and rollback plan. Create separate least-privilege runtime and migration roles where supported. Use TLS, provider at-rest encryption, private auth and encrypted backup policies. Document remaining exposure to database/runtime operators. 
- Implement bank adapter interface with capabilities: createLinkSession, exchangePublicToken, listAccounts, getBalances, syncTransactions, requestRefresh (optional), disconnect, repairConnection, verifyWebhook; no money movement methods. Demo adapter deterministic, Plaid adapter stub; register provider capabilities and Chase allowlist, do not hardcode bank names in core logic. Future institutions require owner opt-in and OAuth capability verification.
- Implement token vault AES-256-GCM with fresh nonce, versioned key references, owner/item/env AAD, tamper rejection, no plaintext in logs; managed KMS path documented. No actual tokens needed. Design versioned key rotation and migration. Phase 09 will add a separately scoped LLM credential vault with its own key and migration.
- Implement retention policy (default 12 months normalized ledger, adjustable after owner review; shorter raw diagnostics zero), cascade removal with separately documented backups, no copying live data to staging. Demo seed script refuses non-demo DB.

## Verification
Migrate ephemeral test DB; test tenant isolation, uniqueness, cents, precision, timestamp, encryption roundtrip/tamper/wrong AAD, reset/seed restrictions and unknown currencies. Test adapter contract with fake provider.

## Exit gate
Schema and data-access layer validated; no live token created; owner access and environment boundaries proven.

Return a concise report: changed files, actual test results, screenshots or synthetic examples where applicable, decisions and blockers, and exact owner actions required next. Update BUILD_STATE.md. No secret values in any report.
