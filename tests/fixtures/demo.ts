import { addCalendarDays, localDate } from '../../domain/dates';
import type { DemoScenario } from '../../domain/demo';
import type { Account, Commitment, Transaction } from '../../domain/ledger';
import { addUsd, usdCents } from '../../domain/money';

export const DEMO_NOW = '2026-03-05T15:00:00.000Z';

export function createDemoScenario(now = new Date(DEMO_NOW)): DemoScenario {
  const asOf = now.toISOString();
  const today = localDate(now);
  const day = (offset: number) => addCalendarDays(today, offset);
  const baselineCents = usdCents(284_762);
  const minimumReserveCents = usdCents(150_000);
  const checkingId = 'demo-account-checking';
  const savingsId = 'demo-account-savings';
  const creditId = 'demo-account-credit';

  const accounts: Account[] = [
    {
      id: checkingId,
      name: 'Everyday checking',
      institutionName: 'Northstar Bank',
      lastFour: '0428',
      type: 'checking',
      cashEligibility: 'liquid',
      balance: {
        asOf,
        availableCents: baselineCents,
        currentCents: usdCents(288_602),
        pendingInclusion: 'included',
      },
    },
    {
      id: savingsId,
      name: 'Reserve savings',
      institutionName: 'Northstar Bank',
      lastFour: '7140',
      type: 'savings',
      cashEligibility: 'reserve',
      balance: {
        asOf,
        availableCents: usdCents(632_000),
        currentCents: usdCents(632_000),
        pendingInclusion: 'included',
      },
    },
    {
      id: creditId,
      name: 'Everyday card',
      institutionName: 'Harbor Card',
      lastFour: '2096',
      type: 'credit',
      cashEligibility: 'excluded',
      balance: {
        asOf,
        availableCents: null,
        currentCents: usdCents(61_427),
        pendingInclusion: 'unknown',
      },
    },
  ];

  const transactions: Transaction[] = [
    {
      id: 'demo-txn-market',
      accountId: checkingId,
      description: 'Juniper Market',
      category: 'Groceries',
      date: day(0),
      amountCents: usdCents(-3_840),
      status: 'pending',
      kind: 'purchase',
    },
    {
      id: 'demo-txn-coffee',
      accountId: creditId,
      description: 'Kettle & Oak',
      category: 'Dining',
      date: day(-1),
      amountCents: usdCents(-1_280),
      status: 'posted',
      kind: 'purchase',
    },
    {
      id: 'demo-txn-rail',
      accountId: checkingId,
      description: 'Cedar Transit',
      category: 'Transport',
      date: day(-2),
      amountCents: usdCents(-2_500),
      status: 'posted',
      kind: 'purchase',
    },
    {
      id: 'demo-txn-refund',
      accountId: creditId,
      description: 'Fieldwork Goods',
      category: 'Shopping',
      date: day(-3),
      amountCents: usdCents(2_400),
      status: 'posted',
      kind: 'refund',
    },
    {
      id: 'demo-txn-savings-out',
      accountId: checkingId,
      description: 'Transfer to reserve',
      category: 'Transfers',
      date: day(-4),
      amountCents: usdCents(-25_000),
      status: 'posted',
      kind: 'transfer',
    },
    {
      id: 'demo-txn-savings-in',
      accountId: savingsId,
      description: 'Transfer from checking',
      category: 'Transfers',
      date: day(-4),
      amountCents: usdCents(25_000),
      status: 'posted',
      kind: 'transfer',
    },
    {
      id: 'demo-txn-card-payment',
      accountId: checkingId,
      description: 'Harbor Card payment',
      category: 'Transfers',
      date: day(-5),
      amountCents: usdCents(-18_600),
      status: 'posted',
      kind: 'creditCardPayment',
    },
    {
      id: 'demo-txn-payroll',
      accountId: checkingId,
      description: 'Payroll deposit',
      category: 'Income',
      date: day(-6),
      amountCents: usdCents(324_000),
      status: 'posted',
      kind: 'income',
    },
  ];

  const nextPayday: Commitment = {
    id: 'demo-commitment-payroll-1',
    label: 'Payroll deposit',
    kind: 'income',
    dueDate: day(8),
    amountCents: usdCents(324_000),
    confidence: 'confirmed',
    source: 'manual',
  };

  const commitments: Commitment[] = [
    {
      id: 'demo-commitment-internet',
      label: 'Home internet',
      kind: 'bill',
      dueDate: day(2),
      amountCents: usdCents(-8_500),
      confidence: 'confirmed',
      source: 'recurring',
    },
    {
      id: 'demo-commitment-auto',
      label: 'Auto payment',
      kind: 'bill',
      dueDate: day(4),
      amountCents: usdCents(-29_500),
      confidence: 'confirmed',
      source: 'manual',
    },
    {
      id: 'demo-commitment-power',
      label: 'Electricity',
      kind: 'bill',
      dueDate: day(6),
      amountCents: usdCents(-10_862),
      confidence: 'estimated',
      source: 'recurring',
    },
    nextPayday,
    {
      id: 'demo-commitment-groceries',
      label: 'Grocery estimate',
      kind: 'bill',
      dueDate: day(12),
      amountCents: usdCents(-14_000),
      confidence: 'estimated',
      source: 'manual',
    },
    {
      id: 'demo-commitment-card',
      label: 'Harbor Card payment',
      kind: 'bill',
      dueDate: day(15),
      amountCents: usdCents(-61_427),
      confidence: 'confirmed',
      source: 'manual',
    },
    { ...nextPayday, id: 'demo-commitment-payroll-2', dueDate: day(22) },
    {
      id: 'demo-commitment-rent',
      label: 'Rent',
      kind: 'bill',
      dueDate: day(27),
      amountCents: usdCents(-155_000),
      confidence: 'confirmed',
      source: 'manual',
    },
  ];

  // Roll the sample obligations into the existing available balance. Today's
  // pending purchase is already reflected there, as are past ledger entries.
  const horizonDays = 30;
  let balanceCents = baselineCents;
  const points = Array.from({ length: horizonDays + 1 }, (_, offset) => {
    const date = day(offset);
    const due = commitments.filter(({ dueDate }) => dueDate === date);
    balanceCents = addUsd(
      balanceCents,
      ...due.map(({ amountCents }) => amountCents),
    );
    return { date, balanceCents };
  });
  const minimumProjectedBalanceCents = usdCents(
    Math.min(...points.map((point) => point.balanceCents)),
  );

  return {
    mode: 'demo',
    asOf,
    cashPoolAccountIds: [checkingId],
    safeToSpendCents: usdCents(
      Math.max(0, minimumProjectedBalanceCents - minimumReserveCents),
    ),
    minimumReserveCents,
    nextPayday,
    accounts,
    transactions,
    commitments,
    forecast: { asOf, horizonDays, points, minimumProjectedBalanceCents },
  };
}
