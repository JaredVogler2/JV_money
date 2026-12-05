# ADR 0004 • Bank provider adapters

Status — Accepted for Phase 01 contracts.

Represent account, balance and transaction data through normalized types. Keep provider identity, raw amount sign and synchronization details at the adapter boundary. Future institutions must follow their reviewed institution policy. Start Chase access through bank-hosted OAuth via Plaid Link after the Sandbox and release gates. [Plaid OAuth guide](https://plaid.com/docs/link/oauth/) · [Chase and Plaid operator guide](../../prompt_build_series/guides/01-chase-plaid.html)

Phase 01 provides adapter contracts and synthetic fixtures. Bank service connections remain unavailable in this phase.
