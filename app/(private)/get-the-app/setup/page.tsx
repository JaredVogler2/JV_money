import Link from 'next/link';
import { PageHeading } from '@/components/demo-records';
import { Icon } from '@/components/ui/icon';
import { readAppConfig } from '@/server/env';

export const metadata = { title: 'Setup guide' };

export default function SetupGuidePage() {
  const { sourceRepositoryUrl } = readAppConfig();
  const commands = [
    `git clone ${sourceRepositoryUrl} jv-money`,
    'cd jv-money',
    'npm ci',
    'npm run dev',
  ].join('\n');

  return (
    <>
      <PageHeading
        title="Setup guide"
        description="Add the hosted demo to your phone or run a copy from the private source repository."
      />
      <div className="stack setup-guide">
        <section className="panel get-app-panel" aria-labelledby="phone-setup">
          <h2 id="phone-setup">Use the hosted demo on your phone</h2>
          <div className="get-app-instructions">
            <div>
              <h3>iPhone</h3>
              <p>
                Open JV Money in Safari. Tap <strong>Share</strong>, then{' '}
                <strong>Add to Home Screen</strong>. If shown, turn on{' '}
                <strong>Open as Web App</strong> and tap <strong>Add</strong>.
              </p>
            </div>
            <div>
              <h3>Android</h3>
              <p>
                Open JV Money in Chrome. In the browser menu, tap{' '}
                <strong>Install app</strong> or{' '}
                <strong>Add to Home screen</strong>.
              </p>
            </div>
          </div>
          <Link className="text-link" href="/">
            Open the demo <Icon name="arrowRight" />
          </Link>
        </section>

        <section className="panel get-app-panel" aria-labelledby="local-setup">
          <h2 id="local-setup">Run your own copy on a computer</h2>
          <div className="get-app-run">
            <ol className="setup-steps">
              <li>
                Accept your GitHub invitation and sign in with the account that
                received it. The repository is private, so GitHub may show a 404
                until your account has access.
              </li>
              <li>Install Git and Node.js 24, which includes npm.</li>
              <li>Run these commands in your terminal.</li>
            </ol>
            <pre>
              <code>{commands}</code>
            </pre>
            <p>
              Open <code>http://localhost:3000</code> on that computer. The demo
              runs with sample data and needs no API keys.
            </p>
          </div>
          <a className="text-link" href={sourceRepositoryUrl}>
            View source on GitHub <Icon name="arrowUpRight" />
          </a>
        </section>

        <section className="panel get-app-panel" aria-labelledby="https-setup">
          <h2 id="https-setup">Open your own copy on a phone</h2>
          <div className="get-app-run">
            <p>
              Deploy your copy to a host that supports Next.js on Node.js 24.
              Use <code>npm ci</code> to install and <code>npm run build</code>{' '}
              to build. Run <code>npm start</code> if your host needs a start
              command. Leave the demo defaults on.
            </p>
            <p>
              Open your deployment’s HTTPS address on your phone, then follow
              the Home Screen steps above. The icon opens your hosted copy and
              requires a network connection.
            </p>
          </div>
        </section>
      </div>
    </>
  );
}
