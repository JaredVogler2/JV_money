import Link from 'next/link';
import {
  AccountsList,
  calendarDate,
  PageHeading,
  snapshotTime,
  TransactionList,
} from '@/components/demo-records';
import { MoneyText } from '@/components/demo-shell';
import { Icon } from '@/components/ui/icon';
import { localDate } from '@/domain/dates';
import { addUsd } from '@/domain/money';
import { readDemoScenario } from '@/server/demo';

export default function TodayPage() {
  const scenario = readDemoScenario();
  const {
    accounts,
    asOf,
    cashPoolAccountIds,
    commitments,
    minimumReserveCents,
    nextPayday,
    safeToSpendCents,
  } = scenario;
  const day = localDate(new Date(asOf));
  const balances = accounts
    .filter(({ id }) => cashPoolAccountIds.includes(id))
    .map((account) => account.balance.availableCents);
  const availableCash =
    balances.length > 0 && balances.every((cents) => cents !== null)
      ? addUsd(...balances)
      : null;
  const upcomingBill = commitments
    .filter(({ kind, dueDate }) => kind === 'bill' && dueDate >= day)
    .sort((left, right) => left.dueDate.localeCompare(right.dueDate))[0];
  const recent = [...scenario.transactions]
    .sort((left, right) => right.date.localeCompare(left.date))
    .slice(0, 3);

  return (
    <>
      <PageHeading title="Today" date={day}>
        <Link className="primary-button" href="/ask">
          <Icon name="spark" /> Ask JV
        </Link>
      </PageHeading>
      <div className="today-grid">
        <section className="cash-card" aria-labelledby="safe-to-spend">
          <div className="cash-art" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <div className="cash-content">
            <h2 id="safe-to-spend">
              <Icon name="wallet" /> Safe to spend
            </h2>
            <MoneyText cents={safeToSpendCents} className="hero-amount" />
            <p className="cash-caption">
              Demo estimate after planned expenses and reserve.
            </p>
          </div>
          <dl className="cash-details">
            <div>
              <dt>Available cash</dt>
              <dd>
                <MoneyText cents={availableCash} />
              </dd>
            </div>
            <div>
              <dt>Minimum reserve</dt>
              <dd>
                <MoneyText cents={minimumReserveCents} />
              </dd>
            </div>
          </dl>
        </section>
        <section className="panel upcoming-panel" aria-labelledby="coming-up">
          <div className="panel-heading">
            <h2 id="coming-up">Coming up</h2>
            <Link className="text-link" href="/plan">
              View plan <Icon name="arrowRight" />
            </Link>
          </div>
          <ul className="records-list">
            <li className="record">
              <span className="record-icon record-icon-inflow">
                <Icon name="arrowDownLeft" />
              </span>
              <div className="record-content">
                <div className="record-title">Next payday</div>
                <p className="record-detail">
                  <time dateTime={nextPayday.dueDate}>
                    {calendarDate(nextPayday.dueDate, true)}
                  </time>
                </p>
              </div>
              <div className="record-amount">
                <MoneyText
                  cents={nextPayday.amountCents}
                  showPlus
                  className="positive"
                />
              </div>
            </li>
            {upcomingBill && (
              <li className="record">
                <span className="record-icon">
                  <Icon name="arrowUpRight" />
                </span>
                <div className="record-content">
                  <div className="record-title">{upcomingBill.label}</div>
                  <p className="record-detail">
                    Next bill ·{' '}
                    <time dateTime={upcomingBill.dueDate}>
                      {calendarDate(upcomingBill.dueDate)}
                    </time>
                  </p>
                </div>
                <div className="record-amount">
                  <MoneyText cents={upcomingBill.amountCents} />
                </div>
              </li>
            )}
          </ul>
          <p className="snapshot">
            <Icon name="clock" /> Snapshot at{' '}
            <time dateTime={asOf}>{snapshotTime(asOf)}</time>
          </p>
        </section>
        <section className="panel" aria-labelledby="accounts">
          <div className="panel-heading">
            <h2 id="accounts">Accounts</h2>
          </div>
          <AccountsList accounts={accounts} />
        </section>
        <section className="panel" aria-labelledby="recent-activity">
          <div className="panel-heading">
            <h2 id="recent-activity">Recent activity</h2>
            <Link className="text-link" href="/activity">
              View all <Icon name="arrowRight" />
            </Link>
          </div>
          <TransactionList transactions={recent} showDate />
        </section>
      </div>
      <p className="demo-note">
        <Icon name="info" /> This demo uses synthetic financial data.
      </p>
    </>
  );
}
