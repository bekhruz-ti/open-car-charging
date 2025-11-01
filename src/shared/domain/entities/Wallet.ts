import type { Currency } from "./Transaction";

export interface WalletBalance {
  readonly amount: number;
  readonly currency: Currency;
}

