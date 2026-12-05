'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { createContext, type ReactNode, useContext, useState } from 'react';
import { formatUsd } from '@/domain/money';
import { Brand } from './ui/brand';
import { Icon, type IconName } from './ui/icon';

const tabs: { href: string; label: string; icon: IconName }[] = [
  { href: '/', label: 'Today', icon: 'today' },
  { href: '/ask', label: 'Ask', icon: 'ask' },
  { href: '/activity', label: 'Activity', icon: 'activity' },
  { href: '/plan', label: 'Plan', icon: 'plan' },
  { href: '/settings', label: 'Settings', icon: 'settings' },
];

const BalancePrivacy = createContext({
  masked: false,
  toggle: () => {},
});

export function MoneyText({
  cents,
  showPlus = false,
  className,
}: {
  cents: Parameters<typeof formatUsd>[0] | null;
  showPlus?: boolean;
  className?: string;
}) {
  const { masked } = useContext(BalancePrivacy);
  if (masked) {
    return (
      <span className={className}>
        <span aria-hidden="true">••••</span>
        <span className="visually-hidden">Amount hidden</span>
      </span>
    );
  }
  const amount = cents === null ? 'Unavailable' : formatUsd(cents);
  return (
    <span className={className}>
      {showPlus && cents !== null && cents > 0 ? '+' : null}
      {amount}
    </span>
  );
}

export function BalancePrivacyButton({
  showLabel = false,
}: {
  showLabel?: boolean;
}) {
  const { masked, toggle } = useContext(BalancePrivacy);
  const label = masked ? 'Show balances' : 'Hide balances';
  return (
    <button
      type="button"
      className={showLabel ? 'text-button' : 'icon-button'}
      aria-label={label}
      onClick={toggle}
    >
      <Icon name={masked ? 'eyeOff' : 'eye'} />
      {showLabel ? <span>{label}</span> : null}
    </button>
  );
}

export function BalanceVisualization({ children }: { children: ReactNode }) {
  const { masked } = useContext(BalancePrivacy);
  if (masked) {
    return <p className="forecast-hidden">Balances are hidden.</p>;
  }
  return children;
}

export function DemoShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [masked, setMasked] = useState(false);

  function toggle() {
    setMasked((current) => !current);
  }

  return (
    <BalancePrivacy.Provider value={{ masked, toggle }}>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <header className="app-header">
        <div className="header-inner">
          <Link href="/" className="brand-link" aria-label="JV Money home">
            <Brand />
          </Link>
          <div className="header-actions">
            <Link
              href="/get-the-app"
              className="text-link header-app-link"
              aria-current={pathname === '/get-the-app' ? 'page' : undefined}
            >
              <span className="header-app-link-full">Get the app</span>
              <span className="header-app-link-short">Get app</span>
            </Link>
            <span className="mode-badge">
              <span aria-hidden="true" />
              Demo
            </span>
            <BalancePrivacyButton />
          </div>
        </div>
      </header>
      <main id="main-content" className="app-main" tabIndex={-1}>
        {children}
      </main>
      <div className="nav-dock">
        <nav className="bottom-nav" aria-label="Main navigation">
          {tabs.map(({ href, label, icon }) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href ? 'page' : undefined}
              className="nav-tab"
            >
              <Icon name={icon} />
              <span>{label}</span>
            </Link>
          ))}
        </nav>
      </div>
    </BalancePrivacy.Provider>
  );
}
