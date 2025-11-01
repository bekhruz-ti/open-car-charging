import type { Transaction } from "../entities/Transaction";
import type { WalletBalance } from "../entities/Wallet";

export interface WalletRepository {
  getBalance(): Promise<WalletBalance>;
  getTransactions(): Promise<readonly Transaction[]>;
}

