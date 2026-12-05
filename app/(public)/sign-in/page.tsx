import Link from 'next/link';
import { Brand } from '@/components/ui/brand';
import { Icon } from '@/components/ui/icon';
import { canReadDemoScenario } from '@/server/demo';

export const metadata = { title: 'Sign in' };
export const dynamic = 'force-dynamic';

export default function SignInPage() {
  return (
    <main className="signed-out">
      <section
        className="panel sign-in-panel"
        aria-labelledby="sign-in-heading"
      >
        <Brand />
        <h1 id="sign-in-heading">Sign in to JV Money</h1>
        <p>
          Personal accounts will be invitation-only. Account access is
          unavailable in this build.
        </p>
        {canReadDemoScenario() && (
          <Link href="/" className="primary-button">
            Back to demo <Icon name="arrowRight" />
          </Link>
        )}
      </section>
    </main>
  );
}
