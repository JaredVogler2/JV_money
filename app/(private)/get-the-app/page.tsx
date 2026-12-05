import { PageHeading } from '@/components/demo-records';
import { Icon } from '@/components/ui/icon';
import { readAppConfig } from '@/server/env';

export const metadata = { title: 'Get the app' };

export default function GetTheAppPage() {
  const { sourceRepositoryUrl } = readAppConfig();

  return (
    <>
      <PageHeading
        title="Get the app"
        description="JV Money’s demo uses synthetic financial data and runs without credentials."
      />
      <div className="get-app-grid">
        <section className="panel get-app-panel" aria-labelledby="install-demo">
          <div className="get-app-panel-heading">
            <span className="record-icon">
              <Icon name="today" />
            </span>
            <h2 id="install-demo">Add this demo to your phone</h2>
          </div>
          <div className="get-app-instructions">
            <div>
              <h3>iPhone</h3>
              <p>
                Open this page in Safari. Tap <strong>Share</strong>, then
                <strong> Add to Home Screen</strong> and <strong>Add</strong>.
              </p>
            </div>
            <div>
              <h3>Android</h3>
              <p>
                Open this page in Chrome or a compatible browser. From the
                browser menu, choose <strong>Install app</strong> or{' '}
                <strong>Add to Home screen</strong>.
              </p>
            </div>
          </div>
        </section>

        <section className="panel get-app-panel" aria-labelledby="run-copy">
          <div className="get-app-panel-heading">
            <span className="record-icon">
              <Icon name="settings" />
            </span>
            <h2 id="run-copy">Run your own copy</h2>
          </div>
          <div className="get-app-run">
            <p>You’ll need a GitHub invitation to access the source.</p>
            <p>
              Install Node.js 24 and clone the GitHub repository. Run both
              commands from the repository root.
            </p>
            <pre>
              <code>{'npm ci\nnpm run dev'}</code>
            </pre>
            <p>
              Open <code>http://localhost:3000</code> on your computer. For
              phone access, open your self-hosted demo at an HTTPS address your
              phone can reach, then use the home screen instructions.
            </p>
            <div className="get-app-links">
              <a className="text-link" href={sourceRepositoryUrl}>
                View source on GitHub <Icon name="arrowUpRight" />
              </a>
              <a
                className="text-link"
                href={`${sourceRepositoryUrl}/blob/main/docs/self-hosting.md`}
              >
                Read the setup guide <Icon name="arrowUpRight" />
              </a>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
