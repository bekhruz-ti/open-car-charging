import type { Station } from "@/src/shared/domain/entities/Station";
import type { StationRepository } from "@/src/shared/domain/ports/StationRepository";
import { container } from "@/src/di/container";
import { TOKENS } from "@/src/di/tokens";

export type StationSortType = "default" | "price" | "nearest";
export type StationFilterStatus = "all" | "available" | "busy";

export interface ListStationsParams {
  readonly searchQuery?: string;
  readonly sortBy?: StationSortType;
  readonly filterStatus?: StationFilterStatus;
}

export class ListStations {
  constructor(private readonly stationRepo: StationRepository) {}

  async execute(params: ListStationsParams = {}): Promise<readonly Station[]> {
    let stations = await this.stationRepo.listStations();

    // Filter by status
    if (params.filterStatus && params.filterStatus !== "all") {
      stations = stations.filter((s) => s.status === params.filterStatus);
    }

    // Filter by search query
    if (params.searchQuery && params.searchQuery.trim().length > 0) {
      const query = params.searchQuery.toLowerCase().trim();
      stations = stations.filter(
        (s) =>
          s.name.toLowerCase().includes(query) ||
          s.address.toLowerCase().includes(query)
      );
    }

    // Sort
    if (params.sortBy === "price") {
      stations = [...stations].sort((a, b) => a.pricePerKwh - b.pricePerKwh);
    }
    // "nearest" would require user location; mock it as default order for now
    // "default" keeps the original order

    return stations;
  }
}

// Factory function for easy resolution
export function createListStationsUseCase(): ListStations {
  const repo = container.resolve<StationRepository>(TOKENS.StationRepository);
  return new ListStations(repo);
}

