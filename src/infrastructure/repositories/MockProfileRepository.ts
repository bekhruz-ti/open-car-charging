import type { UserProfile } from "@/src/shared/domain/entities/UserProfile";
import type { ProfileRepository } from "@/src/shared/domain/ports/ProfileRepository";

const MOCK_PROFILE: UserProfile = {
  id: "user-1",
  name: "Azizbek",
  evModel: "Tesla Model 3",
};

export class MockProfileRepository implements ProfileRepository {
  async getProfile(): Promise<UserProfile> {
    await new Promise((resolve) => setTimeout(resolve, 150));
    return MOCK_PROFILE;
  }
}

