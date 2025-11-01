import type { Transaction } from "@/src/shared/domain/entities/Transaction";
import type { WalletRepository } from "@/src/shared/domain/ports/WalletRepository";
import { container } from "@/src/di/container";
import { TOKENS } from "@/src/di/tokens";

export class ListTransactions {
  constructor(private readonly walletRepo: WalletRepository) {}

  async execute(): Promise<readonly Transaction[]> {
    return await this.walletRepo.getTransactions();
  }
}

export function createListTransactionsUseCase(): ListTransactions {
  const repo = container.resolve<WalletRepository>(TOKENS.WalletRepository);
  return new ListTransactions(repo);
}

