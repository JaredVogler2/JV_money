import type { UsdCents } from './money';

export type AccountType = 'checking' | 'savings' | 'credit';
export type CashEligibility = 'liquid' | 'reserve' | 'excluded';
export type PendingInclusion = 'included' | 'excluded' | 'unknown';

export interface BalanceSnapshot {
  availableCents: UsdCents | null;
  currentCents: UsdCents | null;
  asOf: string;
  pendingInclusion: PendingInclusion;
}

export interface Account {
  id: string;
  name: string;
  institutionName: string;
  lastFour?: string;
  type: AccountType;
  cashEligibility: CashEligibility;
  balance: BalanceSnapshot;
}

export type TransactionKind =
  | 'income'
  | 'purchase'
  | 'transfer'
  | 'refund'
  | 'creditCardPayment'
  | 'hold'
  | 'unknown';

export interface Transaction {
  id: string;
  accountId: string;
  description: string;
  category: string;
  date: string;
  amountCents: UsdCents;
  status: 'pending' | 'posted';
  kind: TransactionKind;
  pendingTransactionId?: string;
}

export interface Commitment {
  id: string;
  label: string;
  kind: 'income' | 'bill';
  dueDate: string;
  amountCents: UsdCents;
  confidence: 'confirmed' | 'estimated';
  source: 'manual' | 'recurring';
}
