import type { Station } from "../entities/Station";

export interface StationRepository {
  listStations(): Promise<readonly Station[]>;
}

