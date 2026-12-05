# 07 | Deterministic affordability and forecasting

You are implementing JV Money in this repository. Read `prompt_build_series/00_MASTER_CONTRACT.md`, the relevant operator guides and `BUILD_STATE.md`. Follow all working rules. Do not start later phases or use live financial data.

## Objective
Implement deterministic money, budget and cash-flow simulation independent of any model.

## Implement
- Pure TypeScript domain functions with integer cents and fixed clock. Settings: checking accounts eligible, protected cash reserve, user-configured period budgets, horizon default 30 days, planned bills and pay cadence, variable spending allowance, minimum data freshness. Reject zero/negative/unreasonable purchase and ambiguous currency; parse cents exactly, no floating money arithmetic.
- Forecast daily event ledger from now through horizon: starting verified available cash; commitments not reflected in balance; pending debits only if not already reflected, else exclude; include reliable scheduled income with conservative scenario (delay/reduce uncertain income); estimate variable spending from recent history excluding transfers and duplicate card payments; allow manual inputs. Credit card liabilities as scheduled obligations, not liquid assets; missed bill/current unknown balance marks material uncertainty. Use low/base/high scenarios, explicit source/confidence and dates; model weekends/holidays with manual override and no guaranteed payday.
- Simulate proposed purchase at selected date and account/cash pool. Compute minimum projected balance, budget remaining, cash reserve margin, next payday and bottleneck date; derive safe-to-spend from conservative minimum surplus with budget cap. YES only when conservative scenario stays above reserve and required inputs fresh/complete; NO if known shortfall or budget breach; CAUTION for marginal scenario/material variability; UNKNOWN if essential data unavailable. Explain status with reason codes and structured evidence. Do not imply bank approval or guarantee.
- Provide server API /api/affordability with workspace-scoped validated request and response. Validate that every selected account belongs to the session workspace. Use a fresh balance refresh policy, exact cents and timestamps; deterministic narrative template short plus expand details. Example: available $3,200, outstanding obligations $1,400, unreflected reserve expenses $300, protected floor $1,000 => $500 safely spendable; after $150 => $350. Include scenarios where future income arrives too late.
- Settings changes manual, not AI edits; label forecasts and actual data separately. Document equations, assumptions, known blind spots, unit tests and golden scenarios.

## Verification
Golden tests for $150 example; daily low before payday despite positive ending balance; pending already included; unknown pending; stale, no paycheck, holiday shift, variable paycheck, duplicate transfer/card payment, savings excluded, zero and negative cash, boundary equality, integer cents, time zone/DST, budget cap, unknown currency and provider failure. Property tests: increasing purchase cannot increase affordability under same inputs; no stale-data YES.

## Exit gate
Engine independently produces consistent, auditable outcomes with no LLM/API keys.

Return a concise report: changed files, actual test results, screenshots or synthetic examples where applicable, decisions and blockers, and exact owner actions required next. Update BUILD_STATE.md. No secret values in any report.
