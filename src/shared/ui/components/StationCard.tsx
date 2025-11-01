import { View, Pressable } from "react-native";
import type { Station } from "@/src/shared/domain/entities/Station";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Text } from "@/components/ui/text";
import { formatCurrency } from "@/src/shared/utils/formatCurrency";
import { MapPin } from "lucide-react-native";

interface StationCardProps {
  readonly station: Station;
  readonly onPress?: (station: Station) => void;
}

export function StationCard({ station, onPress }: StationCardProps) {
  const statusColor = station.status === "available" ? "#10B981" : "#EF4444";
  const statusText = station.status === "available" ? "Available" : "Busy";

  return (
    <Pressable onPress={() => onPress?.(station)} disabled={!onPress}>
      <Card className="mb-3">
        <CardHeader className="pb-2">
          <View className="flex-row items-center mb-1">
            <MapPin size={18} color="#6B7280" style={{ marginRight: 8 }} />
            <Text className="text-lg font-semibold flex-1">{station.name}</Text>
          </View>
          <Text className="text-sm text-muted-foreground">{station.address}</Text>
        </CardHeader>
        <CardContent className="pt-2">
          <View className="flex-row justify-between items-center">
            <View>
              <Text className="text-2xl font-bold text-primary">
                {formatCurrency(station.pricePerKwh, "UZS")}/kWh
              </Text>
            </View>
            <View
              className="px-3 py-1.5 rounded-full"
              style={{ backgroundColor: `${statusColor}20` }}
            >
              <View className="flex-row items-center">
                <View
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: statusColor, marginRight: 6 }}
                />
                <Text className="font-semibold text-sm" style={{ color: statusColor }}>
                  {statusText}
                </Text>
              </View>
            </View>
          </View>
        </CardContent>
      </Card>
    </Pressable>
  );
}

