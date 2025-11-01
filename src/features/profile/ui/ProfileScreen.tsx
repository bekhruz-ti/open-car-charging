import { useState, useEffect } from "react";
import { View, ScrollView, ActivityIndicator, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { User, Car, Settings, LogOut } from "lucide-react-native";
import type { UserProfile } from "@/src/shared/domain/entities/UserProfile";
import { createGetUserProfileUseCase } from "../app/usecases/GetUserProfile";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Text } from "@/components/ui/text";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export function ProfileScreen() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    setLoading(true);
    try {
      const useCase = createGetUserProfileUseCase();
      const result = await useCase.execute();
      setProfile(result);
    } catch (error) {
      console.error("Failed to load profile:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    Alert.alert("Log Out", "Are you sure you want to log out?", [
      { text: "Cancel", style: "cancel" },
      { text: "Log Out", style: "destructive", onPress: () => {} },
    ]);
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
      <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: 24 }}>
        {/* Header */}
        <View className="px-6 pt-4 pb-6">
          <Text variant="h1">Profile</Text>
        </View>

        {/* Profile Card */}
        <View className="px-6 mb-6">
          <Card>
            <CardContent className="py-6">
              {/* User Info */}
              <View className="flex-row items-center mb-4">
                <View className="w-16 h-16 rounded-full bg-primary/10 items-center justify-center" style={{ marginRight: 16 }}>
                  <User size={32} color="#1DB954" />
                </View>
                <View className="flex-1">
                  <Text className="text-2xl font-bold mb-1">{profile?.name || "---"}</Text>
                  <Text className="text-muted-foreground">EV Driver</Text>
                </View>
              </View>

              <Separator className="my-4" />

              {/* EV Model */}
              <View className="flex-row items-center">
                <View className="w-10 h-10 rounded-lg bg-primary/10 items-center justify-center" style={{ marginRight: 12 }}>
                  <Car size={20} color="#1DB954" />
                </View>
                <View className="flex-1">
                  <Text className="text-sm text-muted-foreground mb-0.5">Vehicle</Text>
                  <Text className="text-base font-semibold">
                    {profile?.evModel || "---"}
                  </Text>
                </View>
              </View>
            </CardContent>
          </Card>
        </View>

        {/* Settings Section */}
        <View className="px-6 mb-6">
          <Text variant="h3" className="mb-4">
            Settings
          </Text>
          <Card>
            <CardContent className="py-4">
              <Button variant="ghost" className="justify-start">
                <Settings size={20} color="#6B7280" />
                <Text className="text-foreground">App Settings</Text>
              </Button>
            </CardContent>
          </Card>
        </View>

        {/* Logout Button */}
        <View className="px-6">
          <Button
            variant="outline"
            size="lg"
            onPress={handleLogout}
            className="border-destructive"
          >
            <LogOut size={20} color="#EF4444" />
            <Text className="text-destructive font-semibold">Log Out</Text>
          </Button>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
