import { useState, useEffect } from "react";
import { View, ActivityIndicator, FlatList } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Search, Filter } from "lucide-react-native";
import type { Station } from "@/src/shared/domain/entities/Station";
import {
  createListStationsUseCase,
  type StationSortType,
  type StationFilterStatus,
} from "../app/usecases/ListStations";
import { StationCard } from "@/src/shared/ui/components/StationCard";
import { Text } from "@/components/ui/text";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function StationsScreen() {
  const [stations, setStations] = useState<readonly Station[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<StationSortType>("default");
  const [filterStatus, setFilterStatus] = useState<StationFilterStatus>("all");

  const loadStations = async () => {
    setLoading(true);
    try {
      const useCase = createListStationsUseCase();
      const result = await useCase.execute({ searchQuery, sortBy, filterStatus });
      setStations(result);
    } catch (error) {
      console.error("Failed to load stations:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStations();
  }, [searchQuery, sortBy, filterStatus]);

  const toggleSort = () => {
    setSortBy((prev) => (prev === "price" ? "default" : "price"));
  };

  const toggleFilter = () => {
    setFilterStatus((prev) => {
      if (prev === "all") return "available";
      if (prev === "available") return "busy";
      return "all";
    });
  };

  return (
    <SafeAreaView className="flex-1 bg-background" edges={["top"]}>
      <View className="flex-1">
        <View className="px-6 pt-4 pb-3">
          <Text variant="h1" className="mb-1">
            UZCharge
          </Text>
          <Text className="text-muted-foreground">
            Find EV charging stations in Uzbekistan
          </Text>
        </View>

        <View className="px-6 pb-4 gap-3">
          <View className="flex-row items-center gap-2 bg-secondary rounded-lg px-4 py-2">
            <Search size={20} color="#6B7280" />
            <Input
              placeholder="Search stations..."
              value={searchQuery}
              onChangeText={setSearchQuery}
              className="flex-1 border-0 bg-transparent"
            />
          </View>

          <View className="flex-row gap-2">
            <Button
              variant={filterStatus !== "all" ? "default" : "outline"}
              size="sm"
              onPress={toggleFilter}
              className="flex-row items-center gap-1.5"
            >
              <Filter size={16} color={filterStatus !== "all" ? "white" : "#6B7280"} />
              <Text>
                {filterStatus === "all"
                  ? "All Stations"
                  : filterStatus === "available"
                  ? "Available"
                  : "Busy"}
              </Text>
            </Button>

            <Button
              variant={sortBy === "price" ? "default" : "outline"}
              size="sm"
              onPress={toggleSort}
              className="flex-1"
            >
              <Text>{sortBy === "price" ? "Cheapest" : "Sort by Price"}</Text>
            </Button>
          </View>
        </View>

        {loading ? (
          <View className="flex-1 items-center justify-center">
            <ActivityIndicator size="large" color="#1DB954" />
          </View>
        ) : (
          <FlatList
            data={stations}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => <StationCard station={item} />}
            contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 24 }}
            ListEmptyComponent={
              <View className="items-center justify-center py-12">
                <Text className="text-muted-foreground">No stations found</Text>
              </View>
            }
          />
        )}
      </View>
    </SafeAreaView>
  );
}

