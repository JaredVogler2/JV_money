import type { Account, Transaction } from './ledger';

export type BankProviderId = 'plaid';

export interface BankScope {
  ownerId: string;
  itemId: string;
  environment: 'sandbox' | 'live';
}

export interface TransactionPage {
  added: Transaction[];
  modified: Transaction[];
  removedIds: string[];
  nextCursor: string;
  hasMore: boolean;
}

export interface BankProviderAdapter {
  readonly id: BankProviderId;
  listAccounts(scope: BankScope): Promise<Account[]>;
  fetchTransactions(
    scope: BankScope,
    cursor: string | null,
  ): Promise<TransactionPage>;
}

export const MODEL_PROVIDERS = ['none', 'openai', 'anthropic'] as const;
export type ModelProviderId = (typeof MODEL_PROVIDERS)[number];

export type ModelIntent =
  'affordability' | 'payday' | 'upcoming_bills' | 'unknown';

/** Constructed by the server after the owner has opted in and privacy filtering succeeds. */
export interface SanitizedIntentInput {
  redactedQuestion: string;
}

export interface ModelAdapter {
  readonly id: Exclude<ModelProviderId, 'none'>;
  classify(input: SanitizedIntentInput): Promise<{ intent: ModelIntent }>;
}
