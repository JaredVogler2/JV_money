/// <reference lib="es2023.intl" />

declare const centsBrand: unique symbol;

export type UsdCents = number & { readonly [centsBrand]: 'USD' };

export function isUsdCents(value: unknown): value is UsdCents {
  return typeof value === 'number' && Number.isSafeInteger(value);
}

export function usdCents(value: number): UsdCents {
  if (!isUsdCents(value))
    throw new RangeError('Money must be safe integer USD cents');
  return value;
}

export function addUsd(...values: UsdCents[]): UsdCents {
  return values.reduce((total, value) => usdCents(total + value), usdCents(0));
}

export function normalizePlaidAmount(providerCents: UsdCents): UsdCents {
  return usdCents(providerCents === 0 ? 0 : -providerCents);
}

const usdFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
});

export function formatUsd(
  cents: UsdCents,
  options?: Intl.NumberFormatOptions,
): string {
  const formatter = options
    ? new Intl.NumberFormat('en-US', {
        ...options,
        style: 'currency',
        currency: 'USD',
      })
    : usdFormatter;
  // Pass a decimal string so the formatter can scale cents without floating-point rounding.
  return formatter.format(`${cents}e-2` as `${number}`);
}
