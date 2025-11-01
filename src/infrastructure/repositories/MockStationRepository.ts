import type { Station } from "@/src/shared/domain/entities/Station";
import type { StationRepository } from "@/src/shared/domain/ports/StationRepository";

const MOCK_STATIONS: readonly Station[] = [
  {
    id: "1",
    name: "Chilonzor GreenPoint",
    coordinates: { lat: 41.2856, lng: 69.2034 },
    pricePerKwh: 2300,
    status: "available",
    address: "Chilonzor district, Tashkent",
  },
  {
    id: "2",
    name: "Mirzo Ulugbek Station",
    coordinates: { lat: 41.3142, lng: 69.2856 },
    pricePerKwh: 2600,
    status: "available",
    address: "Mirzo Ulugbek, Tashkent",
  },
  {
    id: "3",
    name: "Yunusabad PowerHub",
    coordinates: { lat: 41.3256, lng: 69.2889 },
    pricePerKwh: 2400,
    status: "busy",
    address: "Yunusabad district, Tashkent",
  },
  {
    id: "4",
    name: "Algoritm Charging Point",
    coordinates: { lat: 41.2995, lng: 69.2401 },
    pricePerKwh: 2800,
    status: "available",
    address: "Algoritm, Tashkent",
  },
  {
    id: "5",
    name: "Tashkent FastCharge",
    coordinates: { lat: 41.3111, lng: 69.2797 },
    pricePerKwh: 2500,
    status: "available",
    address: "Amir Temur Avenue, Tashkent",
  },
  {
    id: "6",
    name: "Sergeli EV Hub",
    coordinates: { lat: 41.2167, lng: 69.2233 },
    pricePerKwh: 2200,
    status: "available",
    address: "Sergeli district, Tashkent",
  },
] as const;

export class MockStationRepository implements StationRepository {
  async listStations(): Promise<readonly Station[]> {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 300));
    return MOCK_STATIONS;
  }
}

