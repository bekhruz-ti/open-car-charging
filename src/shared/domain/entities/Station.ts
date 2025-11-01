export interface Coordinates {
  readonly lat: number;
  readonly lng: number;
}

export type StationStatus = "available" | "busy";

export interface Station {
  readonly id: string;
  readonly name: string;
  readonly coordinates: Coordinates;
  readonly pricePerKwh: number;
  readonly status: StationStatus;
  readonly address: string;
}

