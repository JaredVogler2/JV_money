# ADR 0006 • Deterministic affordability

Status — Accepted for Phase 01 contracts.

Normalize USD money as signed integer cents with explicit account eligibility, balance freshness, pending inclusion and local dates. Model observed balances, posted transactions and future commitments separately.

The Phase 07 server engine owns affordability outcomes. It will use the selected cash pool, baseline, obligations, verified income, spending estimate and reserve to evaluate the minimum projected cash balance. It will return an explicit outcome, reason codes and assumptions. Phase 01 only displays fixture values and sample outcomes. [Master contract](../../prompt_build_series/00_MASTER_CONTRACT.md) · [Cash-flow engine phase](../../prompt_build_series/07_CASHFLOW_ENGINE.md)
