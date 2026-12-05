import type { UsdCents } from '../money';

export interface ForecastPoint {
  date: string;
  balanceCents: UsdCents;
}

export interface Forecast {
  horizonDays: number;
  asOf: string;
  points: ForecastPoint[];
  minimumProjectedBalanceCents: UsdCents;
}

export type AffordabilityOutcome = 'YES' | 'CAUTION' | 'NO' | 'UNKNOWN';

export type AffordabilityReason =
  | 'RESERVE_PRESERVED'
  | 'RESERVE_BREACH'
  | 'BUDGET_BREACH'
  | 'BALANCE_UNAVAILABLE'
  | 'DATA_STALE'
  | 'INCOME_UNCERTAIN'
  | 'OBLIGATIONS_INCOMPLETE';

export interface AffordabilityRequest {
  purchaseCents: UsdCents;
  cashPoolAccountIds: string[];
  horizonDays: number;
  minimumReserveCents: UsdCents;
}

export interface AffordabilityResponse {
  outcome: AffordabilityOutcome;
  reasons: AffordabilityReason[];
  horizonDays: number;
  asOf: string;
  freshness: 'fresh' | 'stale' | 'unknown';
  expectedPayday: string | null;
  lowestProjectedBalanceCents: UsdCents | null;
  assumptions: string[];
}
