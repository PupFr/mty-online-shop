export type MoneyMinor = number;

export function assertMoneyMinor(value: number): MoneyMinor {
  if (!Number.isInteger(value)) {
    throw new Error('Money amounts must be integers in minor units');
  }
  return value;
}
