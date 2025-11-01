import type { UserProfile } from "@/src/shared/domain/entities/UserProfile";
import type { ProfileRepository } from "@/src/shared/domain/ports/ProfileRepository";
import { container } from "@/src/di/container";
import { TOKENS } from "@/src/di/tokens";

export class GetUserProfile {
  constructor(private readonly profileRepo: ProfileRepository) {}

  async execute(): Promise<UserProfile> {
    return await this.profileRepo.getProfile();
  }
}

export function createGetUserProfileUseCase(): GetUserProfile {
  const repo = container.resolve<ProfileRepository>(TOKENS.ProfileRepository);
  return new GetUserProfile(repo);
}

