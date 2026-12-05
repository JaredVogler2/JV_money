import 'server-only';

import { redirect } from 'next/navigation';
import { parseDemoScenario } from '@/domain/demo';
import { createDemoScenario } from '@/tests/fixtures/demo';
import { readAppConfig } from './env';

export function canReadDemoScenario(): boolean {
  return readAppConfig().mode === 'demo';
}

export function readDemoScenario() {
  if (!canReadDemoScenario()) redirect('/sign-in');

  return parseDemoScenario(createDemoScenario());
}
