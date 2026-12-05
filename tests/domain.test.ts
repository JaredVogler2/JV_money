import { describe, expect, it } from 'vitest';
import { addCalendarDays, isLocalDate, localDate } from '../domain/dates';
import { parseDemoScenario } from '../domain/demo';
import {
  addUsd,
  formatUsd,
  normalizePlaidAmount,
  usdCents,
} from '../domain/money';
import { createDemoScenario, DEMO_NOW } from './fixtures/demo';

describe('integer USD cents', () => {
  it('rejects fractional, non-finite, and unsafe amounts', () => {
    for (const amount of [0.1, Infinity, NaN, Number.MAX_SAFE_INTEGER + 1]) {
      expect(() => usdCents(amount)).toThrow(RangeError);
    }
    expect(() =>
      addUsd(usdCents(Number.MAX_SAFE_INTEGER), usdCents(1)),
    ).toThrow(RangeError);
  });

  it('maps provider signs to normalized inflows and outflows', () => {
    expect(normalizePlaidAmount(usdCents(550))).toBe(-550);
    expect(normalizePlaidAmount(usdCents(-550))).toBe(550);
    expect(normalizePlaidAmount(usdCents(0))).toBe(0);
    expect(formatUsd(usdCents(-550))).toBe('-$5.50');
    expect(formatUsd(usdCents(Number.MAX_SAFE_INTEGER))).toBe(
      '$90,071,992,547,409.91',
    );
  });
});

describe('local calendar dates', () => {
  it('keeps date arithmetic separate from daylight saving offsets', () => {
    expect(localDate(new Date('2026-03-08T04:59:00.000Z'))).toBe('2026-03-07');
    expect(localDate(new Date('2026-03-09T04:30:00.000Z'))).toBe('2026-03-09');
    expect(addCalendarDays('2026-03-07', 2)).toBe('2026-03-09');
    expect(addCalendarDays('2024-02-28', 1)).toBe('2024-02-29');
    expect(isLocalDate('2026-02-29')).toBe(false);
  });
});

describe('demo scenario', () => {
  it('is deterministic for the same clock and validates serialized data', () => {
    const scenario = createDemoScenario();
    expect(scenario).toEqual(createDemoScenario(new Date(DEMO_NOW)));
    expect(parseDemoScenario(JSON.parse(JSON.stringify(scenario)))).toEqual(
      scenario,
    );
    expect(scenario.forecast.points[0]?.date).toBe('2026-03-05');
    expect(scenario.nextPayday.dueDate).toBe('2026-03-13');
  });

  it('uses available checking once and keeps credit and reserve savings out of cash', () => {
    const scenario = createDemoScenario();
    expect(scenario.cashPoolAccountIds).toEqual(['demo-account-checking']);
    expect(scenario.forecast.points[0]?.balanceCents).toBe(284_762);
    expect(scenario.forecast.minimumProjectedBalanceCents).toBe(235_900);
    expect(scenario.safeToSpendCents).toBe(85_900);
  });

  it('rejects extra fields, unsafe amounts, non-cash selections, and orphaned ledger rows', () => {
    const scenario = createDemoScenario();
    const malformed = [
      { ...scenario, unexpectedField: 'synthetic' },
      { ...scenario, safeToSpendCents: 10.2 },
      { ...scenario, cashPoolAccountIds: ['demo-account-credit'] },
      { ...scenario, accounts: scenario.accounts.slice(0, 1) },
      {
        ...scenario,
        nextPayday: { ...scenario.nextPayday, dueDate: '2026-02-29' },
      },
      {
        ...scenario,
        forecast: { ...scenario.forecast, minimumProjectedBalanceCents: 0 },
      },
    ];
    for (const input of malformed) {
      expect(() => parseDemoScenario(input)).toThrow('Invalid demo scenario');
    }
  });
});
