# 08 | Trends, obligations and paycheck intelligence

You are implementing JV Money in this repository. Read `prompt_build_series/00_MASTER_CONTRACT.md`, the relevant operator guides and `BUILD_STATE.md`. Follow all working rules. Do not start later phases or use live financial data.

## Objective
Give the owner insight into trends, paycheck timing, and recurring obligations.

## Implement
- Scope ledger reads, manual overrides and aggregated insight responses to the active workspace. Reject a different workspace’s record IDs. Keep private aggregates out of shared caches and test two members with overlapping synthetic dates and categories.
- Build recurring pattern detection locally using merchant/category normalization, consistent amount/date cadence, weekly/biweekly/monthly patterns, uncertainty bands and manual confirmation/correction. Separate candidate from confirmed commitment. Detect biweekly pay from repeated positive payroll-like deposits, not every credit; allow employer labels manually without sending externally. Handle irregular and missing deposits, bonuses, weekends, holidays; show estimated vs confirmed next pay.
- Spending trends: week/month/rolling 30/90 day comparisons, category budgets, month-to-date fair elapsed-period comparison, outliers, cash inflow/outflow and net spending. Exclude transfers and duplicate credit card payments; classify refunds and unknown categories transparently. Show explainability and ability to override categories/rules without altering provider facts. 
- Plan tab: next 7/14/30 days expected bills and deposits, manual planned purchase, low/base/high projected balance with uncertainty shading and minimum cash reserve. Today: safe-to-spend, next pay, upcoming obligations, fresh/stale status. Activity: search/category filters and pending indicators. Ask local templates for next paycheck, bills, monthly dining, budget remaining, lowest balance and “what if I buy X”.
- Use accessible charts (table fallback, textual summaries), no model needed, no unverified transaction labels; handle missing history. Show data provenance as bank/derived/manual and forecast confidence.

## Verification
Synthetic history with irregular pay, two deposits, reimbursements, subscription changes, refunds, late bills, insufficient history and internal transfers; verify expected insights, month boundaries, calendar timezone and charts.

## Exit gate
Trends/payday/commitments work entirely without external LLM and expose uncertainty.

Return a concise report: changed files, actual test results, screenshots or synthetic examples where applicable, decisions and blockers, and exact owner actions required next. Update BUILD_STATE.md. No secret values in any report.
