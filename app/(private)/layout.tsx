import type { ReactNode } from 'react';
import { redirect } from 'next/navigation';
import { DemoShell } from '@/components/demo-shell';
import { canReadDemoScenario } from '@/server/demo';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export default function WorkspaceLayout({ children }: { children: ReactNode }) {
  if (!canReadDemoScenario()) redirect('/sign-in');
  return <DemoShell>{children}</DemoShell>;
}
