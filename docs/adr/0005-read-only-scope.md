# ADR 0005 • Read-only financial scope

Status — Accepted for Phase 01.

JV Money supports budgeting and forecasts. Production providers may read only the account and transaction information needed to support those features. Bank permissions and server routes must exclude transfers, payments, trading, credential collection and automatic financial actions.

Keep institution access managed by approved bank OAuth and use the minimum necessary provider products. The owner's actions in JV Money affect their budget assumptions. [Master contract](../../prompt_build_series/00_MASTER_CONTRACT.md)
