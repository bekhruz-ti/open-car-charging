import type { Transaction } from "@/src/shared/domain/entities/Transaction";
import type { WalletBalance } from "@/src/shared/domain/entities/Wallet";
import type { WalletRepository } from "@/src/shared/domain/ports/WalletRepository";

const MOCK_BALANCE: WalletBalance = {
  amount: 75000,
  currency: "UZS",
};

const MOCK_TRANSACTIONS: readonly Transaction[] = [
  {
    id: "1",
    date: "2025-10-30T14:23:00Z",
    stationId: "5",
    stationName: "Tashkent FastCharge",
    amount: -12000,
    currency: "UZS",
  },
  {
    id: "2",
    date: "2025-10-28T09:15:00Z",
    stationId: "topup",
    stationName: "Wallet Top-up",
    amount: 50000,
    currency: "UZS",
  },
  {
    id: "3",
    date: "2025-10-25T16:45:00Z",
    stationId: "6",
    stationName: "Sergeli EV Hub",
    amount: -10000,
    currency: "UZS",
  },
  {
    id: "4",
    date: "2025-10-22T11:30:00Z",
    stationId: "1",
    stationName: "Chilonzor GreenPoint",
    amount: -8000,
    currency: "UZS",
  },
  {
    id: "5",
    date: "2025-10-20T08:00:00Z",
    stationId: "topup",
    stationName: "Wallet Top-up",
    amount: 30000,
    currency: "UZS",
  },
] as const;

export class MockWalletRepository implements WalletRepository {
  async getBalance(): Promise<WalletBalance> {
    await new Promise((resolve) => setTimeout(resolve, 200));
    return MOCK_BALANCE;
  }

  async getTransactions(): Promise<readonly Transaction[]> {
    await new Promise((resolve) => setTimeout(resolve, 250));
    return MOCK_TRANSACTIONS;
  }
}

