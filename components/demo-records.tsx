import type { ReactNode } from 'react';
import { DEFAULT_TIME_ZONE } from '@/domain/dates';
import type { Account, Commitment, Transaction } from '@/domain/ledger';
import { MoneyText } from './demo-shell';
import { Icon, type IconName } from './ui/icon';

const shortDateFormat = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  timeZone: 'UTC',
});

const longDateFormat = new Intl.DateTimeFormat('en-US', {
  weekday: 'long',
  month: 'long',
  day: 'numeric',
  timeZone: 'UTC',
});

const timeFormat = new Intl.DateTimeFormat('en-US', {
  hour: 'numeric',
  minute: '2-digit',
  timeZone: DEFAULT_TIME_ZONE,
  timeZoneName: 'short',
});

export function calendarDate(date: string, long = false) {
  return (long ? longDateFormat : shortDateFormat).format(
    new Date(date + 'T00:00:00.000Z'),
  );
}

export function snapshotTime(timestamp: string) {
  return timeFormat.format(new Date(timestamp));
}

export function PageHeading({
  title,
  children,
  description,
  date,
}: {
  title: string;
  children?: ReactNode;
  description?: string;
  date?: string;
}) {
  return (
    <div className="page-heading">
      <div>
        {date && (
          <time className="heading-date" dateTime={date}>
            {calendarDate(date, true)}
          </time>
        )}
        <h1>{title}</h1>
        {description && <p>{description}</p>}
      </div>
      {children}
    </div>
  );
}

const accountIcons: Record<Account['type'], IconName> = {
  checking: 'bank',
  savings: 'reserve',
  credit: 'card',
};

const accountLabels: Record<Account['type'], string> = {
  checking: 'Checking',
  savings: 'Savings',
  credit: 'Credit card',
};

export function AccountsList({ accounts }: { accounts: Account[] }) {
  return (
    <ul className="records-list">
      {accounts.map((account) => {
        const available =
          account.type !== 'credit' && account.balance.availableCents !== null;
        return (
          <li className="record" key={account.id}>
            <span className="record-icon">
              <Icon name={accountIcons[account.type]} />
            </span>
            <div className="record-content">
              <div className="record-title">{account.name}</div>
              <p className="record-detail">
                {accountLabels[account.type]}
                {account.lastFour && <span> · ••{account.lastFour}</span>}
              </p>
            </div>
            <div className="record-amount">
              <MoneyText
                cents={
                  available
                    ? account.balance.availableCents
                    : account.balance.currentCents
                }
              />
              <span className="record-detail">
                {available ? 'Available' : 'Current'}
              </span>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

const transactionIcons: Record<Transaction['kind'], IconName> = {
  income: 'arrowDownLeft',
  purchase: 'shopping',
  transfer: 'transfer',
  refund: 'arrowDownLeft',
  creditCardPayment: 'card',
  hold: 'clock',
  unknown: 'activity',
};

export function TransactionList({
  transactions,
  showDate = false,
}: {
  transactions: Transaction[];
  showDate?: boolean;
}) {
  return (
    <ul className="records-list">
      {transactions.map((transaction) => (
        <li className="record" key={transaction.id}>
          <span
            className={
              'record-icon' +
              (transaction.kind === 'income' ? ' record-icon-inflow' : '')
            }
          >
            <Icon name={transactionIcons[transaction.kind]} />
          </span>
          <div className="record-content">
            <div className="record-title">{transaction.description}</div>
            <p className="record-detail">
              {transaction.category}
              {showDate && (
                <span>
                  {' '}
                  ·{' '}
                  <time dateTime={transaction.date}>
                    {calendarDate(transaction.date)}
                  </time>
                </span>
              )}
            </p>
          </div>
          <div className="record-amount">
            <MoneyText
              cents={transaction.amountCents}
              showPlus
              className={transaction.amountCents > 0 ? 'positive' : undefined}
            />
            {transaction.status === 'pending' && (
              <span className="record-detail pending">Pending</span>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}

export function CommitmentList({ commitments }: { commitments: Commitment[] }) {
  return (
    <ul className="records-list">
      {commitments.map((commitment) => {
        const income = commitment.kind === 'income';
        return (
          <li className="record" key={commitment.id}>
            <span
              className={'record-icon' + (income ? ' record-icon-inflow' : '')}
            >
              <Icon name={income ? 'arrowDownLeft' : 'arrowUpRight'} />
            </span>
            <div className="record-content">
              <div className="record-title">{commitment.label}</div>
              <p className="record-detail">
                <time dateTime={commitment.dueDate}>
                  {calendarDate(commitment.dueDate, true)}
                </time>
                {commitment.confidence === 'estimated' && ' · Estimated'}
              </p>
            </div>
            <div className="record-amount">
              <MoneyText
                cents={commitment.amountCents}
                showPlus
                className={income ? 'positive' : undefined}
              />
            </div>
          </li>
        );
      })}
    </ul>
  );
}
