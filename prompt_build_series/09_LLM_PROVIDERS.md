# 09 | OpenAI, Anthropic and AI-off mode

You are implementing JV Money in this repository. Read `prompt_build_series/00_MASTER_CONTRACT.md`, the relevant operator guides and `BUILD_STATE.md`. Follow all working rules. Do not start later phases or use live financial data.

## Objective
Add interchangeable OpenAI and Anthropic support, while preserving the private AI-off experience and exact calculation.

## Implement
- Define LlmProvider interface and registry for none/openai/anthropic; use official current OpenAI and Anthropic SDKs in server-only files. Model name supplied via validated allowlist/owner-selected model ID (OPENAI_MODEL, ANTHROPIC_MODEL), never hardcode a supposedly latest model. Configured status only; no client receives keys. Owner may configure either or both directly in Vercel Secret variables OPENAI_API_KEY and ANTHROPIC_API_KEY. Optional future providers must be reviewed; no arbitrary OpenAI-compatible URLs, keys in browser or proxying arbitrary requests.
- Settings: AI mode off (default), OpenAI, Anthropic; clear indicator of selected provider, available configured models, privacy disclosure and explicit opt-in per provider; switching providers never silently shares context or retries across vendors. Support provider-specific test connection using nonsensitive synthetic prompt. Rate/usage ceilings, max input and output tokens, timeout, bounded retries, circuit breaker, redacted usage metrics; no model key exposure or charge-bearing auto calls during builds.
- First parse standard queries locally, including “this is 150 can I afford it” with deterministic cents parser. For ambiguous natural language, use strict validated intent schema (affordability, next_payday, upcoming_bills, spending_trend, cashflow, budget_remaining, clarify); sanitize input, substitute numeric placeholders and filter merchant names, bank/account names, identifiers and sensitive strings before external call. If cannot safely redact, ask clarifying question locally; don't send raw text. Do not send transaction history, account balances, dates linked to identity or bank details; no full chat transcript. Use enum-only action/validated date/category parameters; reconstruct monetary amounts from locally parsed input. Treat model output as untrusted; never let model generate queries, execute tools, access secrets or set outcome. Use Responses API with store:false and no persisted conversations where supported; Anthropic Messages stateless/no tools/files/caching; confirm current data controls, retention exceptions and pricing.
- Execute intent only through fixed owner-scoped service registry. Render exact decision, amounts, dates and explanation using deterministic templates from validated service result, not generated numerical prose. Chat no storage by default; if owner opts into history, define retention/delete and never resend to model. 
- Test no-key and wrong-key behavior; deterministic common questions always work. Provider failure fallback local/clarification; do not use different vendor automatically. Document API subscription/billing is separate from consumer chat plan.

## Verification
Mock each SDK and spy on payload: assert no raw transactions, identity, account IDs, keys, exact balances, raw prompts or unnecessary exact amounts. Injection tests from user/merchant strings and malformed model result; compare identical engine answer with off/OpenAI/Anthropic, unavailable model, timeout, refusal, 429, schema failure and opt-out. Verify no external calls in off mode or failed redaction.

## Exit gate
Both provider adapters and AI-off mode tested. Actual provider calls only with owner opt-in and directly configured key. No LLM can alter a financial decision.

Return a concise report: changed files, actual test results, screenshots or synthetic examples where applicable, decisions and blockers, and exact owner actions required next. Update BUILD_STATE.md. No secret values in any report.
