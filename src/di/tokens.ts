export const TOKENS = {
  StationRepository: Symbol("StationRepository"),
  WalletRepository: Symbol("WalletRepository"),
  ProfileRepository: Symbol("ProfileRepository"),
  Logger: Symbol("Logger"),
} as const;

export type TokenType = (typeof TOKENS)[keyof typeof TOKENS];

