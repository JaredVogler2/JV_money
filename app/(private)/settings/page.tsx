import Link from 'next/link';
import { PageHeading } from '@/components/demo-records';
import { BalancePrivacyButton } from '@/components/demo-shell';
import { Icon } from '@/components/ui/icon';
import { DEFAULT_TIME_ZONE } from '@/domain/dates';
import { readDemoScenario } from '@/server/demo';

export const metadata = { title: 'Settings' };

export default function SettingsPage() {
  const { mode } = readDemoScenario();

  return (
    <>
      <PageHeading
        title="Settings"
        description="Your demo environment and display preferences."
      />
      <div className="stack">
        <section className="panel" aria-labelledby="environment-heading">
          <div className="panel-heading">
            <h2 id="environment-heading">Environment</h2>
          </div>
          <dl className="records-list">
            <div className="record">
              <span className="record-icon">
                <Icon name="bank" />
              </span>
              <div className="record-content">
                <dt className="record-title">Bank connections</dt>
                <dd className="record-detail">Synthetic accounts</dd>
              </div>
              <span className="setting-value">
                {mode === 'demo' ? 'Demo only' : mode}
              </span>
            </div>
            <div className="record">
              <span className="record-icon">
                <Icon name="spark" />
              </span>
              <div className="record-content">
                <dt className="record-title">AI settings</dt>
                <dd className="record-detail">
                  When owner setup is available, add and manage your own OpenAI
                  and Anthropic API keys separately here. Key entry is
                  unavailable in this demo.
                </dd>
              </div>
              <span className="setting-value">Off</span>
            </div>
            <div className="record">
              <span className="record-icon">
                <Icon name="clock" />
              </span>
              <div className="record-content">
                <dt className="record-title">Demo time zone</dt>
                <dd className="record-detail">{DEFAULT_TIME_ZONE}</dd>
              </div>
            </div>
          </dl>
        </section>
        <section className="panel" aria-labelledby="privacy-heading">
          <div className="panel-heading">
            <h2 id="privacy-heading">Privacy</h2>
          </div>
          <div className="record">
            <span className="record-icon">
              <Icon name="shield" />
            </span>
            <div className="record-content">
              <div className="record-title">Balance visibility</div>
              <p className="record-detail">Hide amounts while you browse.</p>
            </div>
            <BalancePrivacyButton showLabel />
          </div>
          <div className="record">
            <span className="record-icon">
              <Icon name="signOut" />
            </span>
            <div className="record-content">
              <div className="record-title">Demo session</div>
              <p className="record-detail">Return to the signed-out screen.</p>
            </div>
            <Link className="text-link" href="/sign-in">
              Sign out <Icon name="chevron" />
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
