import { useState, useEffect } from "react";
import { View, ScrollView, ActivityIndicator, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { MapPin, Navigation, Zap } from "lucide-react-native";
import type { Station } from "@/src/shared/domain/entities/Station";
import { createListStationsUseCase } from "@/src/features/stations/app/usecases/ListStations";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Text } from "@/components/ui/text";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/src/shared/utils/formatCurrency";

export function MapScreen() {
  const [stations, setStations] = useState<readonly Station[]>([]);
  const [selectedStation, setSelectedStation] = useState<Station | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStations();
  }, []);

  const loadStations = async () => {
    setLoading(true);
    try {
      const useCase = createListStationsUseCase();
      const result = await useCase.execute();
      setStations(result);
    } catch (error) {
      console.error("Failed to load stations:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleNavigate = (station: Station) => {
    Alert.alert(
      "Navigate",
      `Navigate to ${station.name}?\n\nThis will open your maps app.`,
      [{ text: "Cancel" }, { text: "Navigate" }]
    );
  };

  const handlePay = (station: Station) => {
    Alert.alert(
      "Start Charging",
      `Start charging at ${station.name}?\n\nRate: ${formatCurrency(
        station.pricePerKwh,
        "UZS"
      )}/kWh`,
      [{ text: "Cancel" }, { text: "Start" }]
    );
  };

  if (loading) {
    return (
      <SafeAreaView className="flex-1 bg-background" edges={["top"]}>
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator size="large" color="#1DB954" />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-background" edges={["top"]}>
      <View className="flex-1">
        {/* Map Placeholder */}
        <View className="flex-1 bg-secondary items-center justify-center">
          <MapPin size={64} color="#1DB954" strokeWidth={1.5} />
          <Text className="text-muted-foreground mt-4">Map view</Text>
          <Text className="text-sm text-muted-foreground">
            {stations.length} stations in Tashkent
          </Text>
        </View>

        {/* Station List/Bottom Sheet */}
        <ScrollView
          className="max-h-[50%] bg-background"
          contentContainerStyle={{ padding: 24 }}
        >
          <Text variant="h3" className="mb-2">
            Nearby Stations
          </Text>

          {stations.map((station) => {
            const statusColor = station.status === "available" ? "#10B981" : "#EF4444";
            const statusText = station.status === "available" ? "Available" : "Busy";

            return (
              <Card key={station.id} className="mb-3">
                <CardHeader className="pb-2">
                  <View className="flex-row items-start justify-between">
                    <View className="flex-1">
                      <Text className="text-lg font-semibold mb-1">{station.name}</Text>
                      <Text className="text-sm text-muted-foreground">
                        {station.address}
                      </Text>
                    </View>
                    <View
                      className="px-2.5 py-1 rounded-full ml-2"
                      style={{ backgroundColor: `${statusColor}20` }}
                    >
                      <Text className="text-xs font-semibold" style={{ color: statusColor }}>
                        {statusText}
                      </Text>
                    </View>
                  </View>
                </CardHeader>
                <CardContent className="pt-2">
                  <Text className="text-xl font-bold text-primary mb-3">
                    {formatCurrency(station.pricePerKwh, "UZS")}/kWh
                  </Text>
                  <View className="flex-row">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 mr-2"
                      onPress={() => handleNavigate(station)}
                    >
                      <Navigation size={16} color="#6B7280" />
                      <Text>Navigate</Text>
                    </Button>
                    <Button
                      size="sm"
                      className="flex-1"
                      onPress={() => handlePay(station)}
                      disabled={station.status === "busy"}
                    >
                      <Zap size={16} color="white" />
                      <Text>Pay</Text>
                    </Button>
                  </View>
                </CardContent>
              </Card>
            );
          })}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}
