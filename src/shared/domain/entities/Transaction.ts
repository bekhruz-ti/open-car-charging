export type Currency = "UZS";

export interface Transaction {
  readonly id: string;
  readonly date: string; // ISO 8601 string
  readonly stationId: string;
  readonly stationName: string;
  readonly amount: number;
  readonly currency: Currency;
}

