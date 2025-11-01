import type { Currency } from "../domain/entities/Transaction";

export function formatCurrency(amount: number, currency: Currency): string {
  const formatted = amount.toLocaleString("en-US");
  return `${formatted} ${currency}`;
}

export function formatCurrencyWithSign(amount: number, currency: Currency): string {
  const sign = amount >= 0 ? "+" : "";
  return `${sign}${formatCurrency(amount, currency)}`;
}

