import { describe, expect, it, vi } from 'vitest';
import { parseAppConfig } from '@/server/env';

vi.mock('server-only', () => ({}));

describe('Phase 01 environment', () => {
  it('uses credential-free defaults', () => {
    expect(parseAppConfig({})).toEqual({
      mode: 'demo',
      liveBankingEnabled: false,
      origin: 'http://localhost:3000',
      ownerUserId: null,
      timeZone: 'America/New_York',
      currency: 'USD',
      aiMode: 'none',
    });
  });

  it('accepts sandbox without enabling financial access', () => {
    expect(
      parseAppConfig({
        APP_MODE: 'sandbox',
        APP_ORIGIN: 'https://sandbox.example.com/',
      }),
    ).toMatchObject({
      mode: 'sandbox',
      liveBankingEnabled: false,
      origin: 'https://sandbox.example.com',
    });
  });

  it.each(['invalid', '', 'Demo'])('rejects unknown mode %j', (mode) => {
    expect(() => parseAppConfig({ APP_MODE: mode })).toThrow(/APP_MODE/);
  });

  it.each(['TRUE', '1', 'yes', ''])(
    'rejects ambiguous live flag %j',
    (flag) => {
      expect(() => parseAppConfig({ LIVE_BANKING_ENABLED: flag })).toThrow(
        /LIVE_BANKING_ENABLED/,
      );
    },
  );

  it.each(['development', 'test', 'preview', 'production'])(
    'rejects live mode and banking in %s',
    (environment) => {
      const deployment = { VERCEL_ENV: environment, NODE_ENV: 'production' };
      expect(() => parseAppConfig({ ...deployment, APP_MODE: 'live' })).toThrow(
        /unavailable/,
      );
      expect(() =>
        parseAppConfig({ ...deployment, LIVE_BANKING_ENABLED: 'true' }),
      ).toThrow(/unavailable/);
    },
  );

  it.each([
    'http://example.com',
    'https://example.com/path',
    'https://example.com?other=1',
    'https://example.com#fragment',
    'https://user@example.com',
    '://',
  ])('rejects unsafe or non-origin URLs', (origin) => {
    expect(() => parseAppConfig({ APP_ORIGIN: origin })).toThrow(/APP_ORIGIN/);
  });

  it.each([
    ['APP_CURRENCY', 'EUR'],
    ['APP_TIME_ZONE', 'Not/AZone'],
    ['APP_TIME_ZONE', '+03:00'],
    ['AI_MODE', 'openai'],
    ['OWNER_USER_ID', 'one,two'],
  ])('rejects invalid %s without echoing the value', (key, value) => {
    expect(() => parseAppConfig({ [key]: value })).toThrow(key);
    expect(() => parseAppConfig({ [key]: value })).not.toThrow(value);
  });
});
