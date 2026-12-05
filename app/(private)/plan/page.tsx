import {
  calendarDate,
  CommitmentList,
  PageHeading,
} from '@/components/demo-records';
import { BalanceVisualization, MoneyText } from '@/components/demo-shell';
import type { ForecastPoint } from '@/domain/forecast';
import { readDemoScenario } from '@/server/demo';

export const metadata = { title: 'Plan' };

function ForecastChart({ points }: { points: ForecastPoint[] }) {
  if (points.length === 0)
    return <p className="forecast-hidden">No projection is available.</p>;

  const balances = points.map(({ balanceCents }) => balanceCents);
  const low = Math.min(...balances);
  const range = Math.max(1, Math.max(...balances) - low);
  const line = points
    .map(({ balanceCents }, index) =>
      [
        (index / Math.max(1, points.length - 1)) * 640,
        133 - ((balanceCents - low) / range) * 110,
      ].join(','),
    )
    .join(' ');
  const lastDate = points[points.length - 1].date;

  return (
    <BalanceVisualization>
      <figure className="forecast">
        <div className="chart-grid">
          <svg
            role="img"
            aria-label="Line chart of the sample cash balance"
            viewBox="0 0 640 150"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="balance-fill" x2="0" y2="1">
                <stop offset="0" stopColor="currentColor" stopOpacity="0.23" />
                <stop offset="1" stopColor="currentColor" stopOpacity="0.025" />
              </linearGradient>
            </defs>
            <polygon
              points={`0,150 ${line} 640,150`}
              fill="url(#balance-fill)"
            />
            <polyline
              points={line}
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        </div>
        <figcaption>
          <time dateTime={points[0].date}>{calendarDate(points[0].date)}</time>
          <time dateTime={lastDate}>{calendarDate(lastDate)}</time>
        </figcaption>
      </figure>
    </BalanceVisualization>
  );
}

export default function PlanPage() {
  const { commitments, forecast, minimumReserveCents } = readDemoScenario();
  const upcoming = [...commitments].sort((left, right) =>
    left.dueDate.localeCompare(right.dueDate),
  );

  return (
    <>
      <PageHeading
        title="Plan"
        description="See how scheduled income and bills affect the demo cash balance."
      />
      <div className="stack">
        <section className="panel" aria-labelledby="forecast-heading">
          <div className="panel-heading">
            <h2 id="forecast-heading">
              {forecast.horizonDays}-day cash projection
            </h2>
          </div>
          <ForecastChart points={forecast.points} />
          <dl className="forecast-stats">
            <div>
              <dt>Projected low</dt>
              <dd>
                <MoneyText cents={forecast.minimumProjectedBalanceCents} />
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
        <section className="panel" aria-labelledby="scheduled-heading">
          <div className="panel-heading">
            <h2 id="scheduled-heading">Scheduled income and bills</h2>
          </div>
          <CommitmentList commitments={upcoming} />
        </section>
      </div>
    </>
  );
}
