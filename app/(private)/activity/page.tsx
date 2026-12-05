import {
  calendarDate,
  PageHeading,
  TransactionList,
} from '@/components/demo-records';
import { readDemoScenario } from '@/server/demo';

export const metadata = { title: 'Activity' };

export default function ActivityPage() {
  const { transactions } = readDemoScenario();
  const dates = [...new Set(transactions.map(({ date }) => date))]
    .sort()
    .reverse();

  return (
    <>
      <PageHeading
        title="Activity"
        description="Recent transactions across your demo accounts."
      />
      <div className="stack">
        {dates.map((date) => (
          <section
            className="panel"
            key={date}
            aria-labelledby={`date-${date}`}
          >
            <div className="panel-heading">
              <h2 id={`date-${date}`}>
                <time dateTime={date}>{calendarDate(date, true)}</time>
              </h2>
            </div>
            <TransactionList
              transactions={transactions.filter(
                (transaction) => transaction.date === date,
              )}
            />
          </section>
        ))}
      </div>
    </>
  );
}
