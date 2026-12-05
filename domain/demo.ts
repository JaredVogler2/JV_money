import { addCalendarDays, isLocalDate, isUtcInstant, localDate } from './dates';
import { DomainError } from './errors';
import type { Forecast, ForecastPoint } from './forecast';
import type {
  Account,
  BalanceSnapshot,
  Commitment,
  Transaction,
} from './ledger';
import { isUsdCents, type UsdCents } from './money';

export interface DemoScenario {
  mode: 'demo';
  asOf: string;
  cashPoolAccountIds: string[];
  safeToSpendCents: UsdCents;
  minimumReserveCents: UsdCents;
  nextPayday: Commitment;
  accounts: Account[];
  transactions: Transaction[];
  commitments: Commitment[];
  forecast: Forecast;
}

function recordWithKeys(
  value: unknown,
  keys: string[],
): value is Record<string, unknown> {
  return (
    typeof value === 'object' &&
    value !== null &&
    !Array.isArray(value) &&
    Object.keys(value).every((key) => keys.includes(key))
  );
}

function isText(value: unknown): value is string {
  return (
    typeof value === 'string' && value.trim().length > 0 && value.length <= 120
  );
}

function isNonnegativeCents(value: unknown): value is UsdCents {
  return isUsdCents(value) && value >= 0;
}

function isList<T>(
  value: unknown,
  validate: (entry: unknown) => entry is T,
): value is T[] {
  return Array.isArray(value) && Array.from(value).every(validate);
}

function isBalance(value: unknown): value is BalanceSnapshot {
  return (
    recordWithKeys(value, [
      'availableCents',
      'currentCents',
      'asOf',
      'pendingInclusion',
    ]) &&
    (value.availableCents === null || isUsdCents(value.availableCents)) &&
    (value.currentCents === null || isUsdCents(value.currentCents)) &&
    isUtcInstant(value.asOf) &&
    typeof value.pendingInclusion === 'string' &&
    ['included', 'excluded', 'unknown'].includes(value.pendingInclusion)
  );
}

function isAccount(value: unknown): value is Account {
  return (
    recordWithKeys(value, [
      'id',
      'name',
      'institutionName',
      'lastFour',
      'type',
      'cashEligibility',
      'balance',
    ]) &&
    isText(value.id) &&
    isText(value.name) &&
    isText(value.institutionName) &&
    (value.lastFour === undefined ||
      (typeof value.lastFour === 'string' && /^\d{4}$/.test(value.lastFour))) &&
    typeof value.type === 'string' &&
    ['checking', 'savings', 'credit'].includes(value.type) &&
    typeof value.cashEligibility === 'string' &&
    ['liquid', 'reserve', 'excluded'].includes(value.cashEligibility) &&
    (value.type !== 'credit' || value.cashEligibility === 'excluded') &&
    isBalance(value.balance)
  );
}

function isTransaction(value: unknown): value is Transaction {
  return (
    recordWithKeys(value, [
      'id',
      'accountId',
      'description',
      'category',
      'date',
      'amountCents',
      'status',
      'kind',
      'pendingTransactionId',
    ]) &&
    isText(value.id) &&
    isText(value.accountId) &&
    isText(value.description) &&
    isText(value.category) &&
    isLocalDate(value.date) &&
    isUsdCents(value.amountCents) &&
    (value.status === 'pending' || value.status === 'posted') &&
    typeof value.kind === 'string' &&
    [
      'income',
      'purchase',
      'transfer',
      'refund',
      'creditCardPayment',
      'hold',
      'unknown',
    ].includes(value.kind) &&
    (value.pendingTransactionId === undefined ||
      isText(value.pendingTransactionId))
  );
}

function isCommitment(value: unknown): value is Commitment {
  return (
    recordWithKeys(value, [
      'id',
      'label',
      'kind',
      'dueDate',
      'amountCents',
      'confidence',
      'source',
    ]) &&
    isText(value.id) &&
    isText(value.label) &&
    isLocalDate(value.dueDate) &&
    isUsdCents(value.amountCents) &&
    ((value.kind === 'income' && value.amountCents > 0) ||
      (value.kind === 'bill' && value.amountCents < 0)) &&
    (value.confidence === 'confirmed' || value.confidence === 'estimated') &&
    (value.source === 'manual' || value.source === 'recurring')
  );
}

function isForecastPoint(value: unknown): value is ForecastPoint {
  return (
    recordWithKeys(value, ['date', 'balanceCents']) &&
    isLocalDate(value.date) &&
    isUsdCents(value.balanceCents)
  );
}

function isForecast(value: unknown): value is Forecast {
  if (
    !recordWithKeys(value, [
      'horizonDays',
      'asOf',
      'points',
      'minimumProjectedBalanceCents',
    ])
  )
    return false;
  const { horizonDays, asOf, points, minimumProjectedBalanceCents } = value;
  if (
    typeof horizonDays !== 'number' ||
    !Number.isInteger(horizonDays) ||
    horizonDays < 1 ||
    horizonDays > 366 ||
    !isUtcInstant(asOf) ||
    !isList(points, isForecastPoint) ||
    points.length !== horizonDays + 1 ||
    !isUsdCents(minimumProjectedBalanceCents)
  )
    return false;

  const start = localDate(new Date(asOf));
  return (
    points.every(
      (point, index) => point.date === addCalendarDays(start, index),
    ) &&
    minimumProjectedBalanceCents ===
      Math.min(...points.map(({ balanceCents }) => balanceCents))
  );
}

function isDemoScenario(value: unknown): value is DemoScenario {
  return (
    recordWithKeys(value, [
      'mode',
      'asOf',
      'cashPoolAccountIds',
      'safeToSpendCents',
      'minimumReserveCents',
      'nextPayday',
      'accounts',
      'transactions',
      'commitments',
      'forecast',
    ]) &&
    value.mode === 'demo' &&
    isUtcInstant(value.asOf) &&
    isList(value.cashPoolAccountIds, isText) &&
    isNonnegativeCents(value.safeToSpendCents) &&
    isNonnegativeCents(value.minimumReserveCents) &&
    isCommitment(value.nextPayday) &&
    value.nextPayday.kind === 'income' &&
    value.nextPayday.confidence === 'confirmed' &&
    isList(value.accounts, isAccount) &&
    isList(value.transactions, isTransaction) &&
    isList(value.commitments, isCommitment) &&
    isForecast(value.forecast)
  );
}

function uniqueIds(entries: { id: string }[]): boolean {
  return new Set(entries.map(({ id }) => id)).size === entries.length;
}

function isConsistentScenario(scenario: DemoScenario): boolean {
  const accountById = new Map(
    scenario.accounts.map((account) => [account.id, account]),
  );
  const today = localDate(new Date(scenario.asOf));
  const nextConfirmedIncome = scenario.commitments
    .filter(
      (entry) =>
        entry.kind === 'income' &&
        entry.confidence === 'confirmed' &&
        entry.dueDate >= today,
    )
    .sort((left, right) => left.dueDate.localeCompare(right.dueDate))[0];
  const { nextPayday } = scenario;

  return (
    uniqueIds(scenario.accounts) &&
    uniqueIds(scenario.transactions) &&
    uniqueIds(scenario.commitments) &&
    scenario.cashPoolAccountIds.length > 0 &&
    new Set(scenario.cashPoolAccountIds).size ===
      scenario.cashPoolAccountIds.length &&
    scenario.cashPoolAccountIds.every(
      (id) => accountById.get(id)?.cashEligibility === 'liquid',
    ) &&
    scenario.transactions.every(({ accountId }) =>
      accountById.has(accountId),
    ) &&
    nextConfirmedIncome?.id === nextPayday.id &&
    nextConfirmedIncome.label === nextPayday.label &&
    nextConfirmedIncome.dueDate === nextPayday.dueDate &&
    nextConfirmedIncome.amountCents === nextPayday.amountCents &&
    nextConfirmedIncome.source === nextPayday.source &&
    scenario.forecast.asOf === scenario.asOf &&
    addCalendarDays(nextPayday.dueDate, 7) <=
      addCalendarDays(today, scenario.forecast.horizonDays)
  );
}

export function parseDemoScenario(value: unknown): DemoScenario {
  if (!isDemoScenario(value) || !isConsistentScenario(value)) {
    throw new DomainError('INVALID_INPUT', 'Invalid demo scenario');
  }
  return value;
}
