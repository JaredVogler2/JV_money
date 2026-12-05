import Link from 'next/link';
import {
  calendarDate,
  CommitmentList,
  PageHeading,
} from '@/components/demo-records';
import { MoneyText } from '@/components/demo-shell';
import { Icon } from '@/components/ui/icon';
import { readDemoScenario } from '@/server/demo';

export const metadata = { title: 'Ask' };

export default function AskPage() {
  const { commitments, minimumReserveCents, nextPayday, safeToSpendCents } =
    readDemoScenario();
  const bills = commitments
    .filter(({ kind }) => kind === 'bill')
    .sort((left, right) => left.dueDate.localeCompare(right.dueDate));

  return (
    <>
      <PageHeading
        title="Ask"
        description="Explore answers from your demo snapshot."
      />
      <section
        className="panel content-panel"
        aria-labelledby="sample-questions"
      >
        <div className="panel-heading">
          <h2 id="sample-questions">Sample questions</h2>
        </div>
        <div className="questions">
          <details>
            <summary>
              <Icon name="wallet" /> How much can I spend?
              <Icon name="chevron" className="question-chevron" />
            </summary>
            <p>
              The demo estimates{' '}
              <strong>
                <MoneyText cents={safeToSpendCents} />
              </strong>{' '}
              available after planned expenses and a{' '}
              <MoneyText cents={minimumReserveCents} /> minimum reserve.
            </p>
            <Link className="text-link details-link" href="/plan">
              Review the plan <Icon name="arrowRight" />
            </Link>
          </details>
          <details>
            <summary>
              <Icon name="plan" /> When do I get paid?
              <Icon name="chevron" className="question-chevron" />
            </summary>
            <p>
              The next demo payday is{' '}
              <strong>
                <time dateTime={nextPayday.dueDate}>
                  {calendarDate(nextPayday.dueDate, true)}
                </time>
              </strong>
              , with expected income of{' '}
              <MoneyText cents={nextPayday.amountCents} />.
            </p>
          </details>
          <details>
            <summary>
              <Icon name="activity" /> What bills are coming up?
              <Icon name="chevron" className="question-chevron" />
            </summary>
            <div className="details-list">
              <CommitmentList commitments={bills} />
            </div>
          </details>
        </div>
      </section>
      <p className="demo-note">
        <Icon name="info" /> Answers use the demo scenario. AI is off.
      </p>
    </>
  );
}
