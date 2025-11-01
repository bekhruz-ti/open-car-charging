import type { WalletBalance } from "@/src/shared/domain/entities/Wallet";
import type { WalletRepository } from "@/src/shared/domain/ports/WalletRepository";
import { container } from "@/src/di/container";
import { TOKENS } from "@/src/di/tokens";

export class GetBalance {
  constructor(private readonly walletRepo: WalletRepository) {}

  async execute(): Promise<WalletBalance> {
    return await this.walletRepo.getBalance();
  }
}

export function createGetBalanceUseCase(): GetBalance {
  const repo = container.resolve<WalletRepository>(TOKENS.WalletRepository);
  return new GetBalance(repo);
}

