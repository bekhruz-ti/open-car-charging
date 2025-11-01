import { useEffect, type ReactNode } from "react";
import { container } from "@/src/di/container";
import { TOKENS } from "@/src/di/tokens";
import { MockStationRepository } from "@/src/infrastructure/repositories/MockStationRepository";
import { MockWalletRepository } from "@/src/infrastructure/repositories/MockWalletRepository";
import { MockProfileRepository } from "@/src/infrastructure/repositories/MockProfileRepository";
import { ConsoleLogger } from "@/src/infrastructure/services/ConsoleLogger";

interface DIProviderProps {
  readonly children: ReactNode;
}

export function DIProvider({ children }: DIProviderProps) {
  useEffect(() => {
    // Register all dependencies
    container.register(TOKENS.StationRepository, MockStationRepository);
    container.register(TOKENS.WalletRepository, MockWalletRepository);
    container.register(TOKENS.ProfileRepository, MockProfileRepository);
    container.register(TOKENS.Logger, ConsoleLogger);

    // Cleanup on unmount (mostly for testing/hot reload)
    return () => {
      container.clear();
    };
  }, []);

  return <>{children}</>;
}

