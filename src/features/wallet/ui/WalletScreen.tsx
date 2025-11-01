import { useState, useEffect } from "react";
import { View, ScrollView, ActivityIndicator, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import type { WalletBalance } from "@/src/shared/domain/entities/Wallet";
import type { Transaction } from "@/src/shared/domain/entities/Transaction";
import { createGetBalanceUseCase } from "../app/usecases/GetBalance";
import { createListTransactionsUseCase } from "../app/usecases/ListTransactions";
import { Card, CardContent } from "@/components/ui/card";
import { Text } from "@/components/ui/text";
import { Button } from "@/components/ui/button";
import { formatCurrency, formatCurrencyWithSign } from "@/src/shared/utils/formatCurrency";
import { formatDate } from "@/src/shared/utils/formatDate";

export function WalletScreen() {
  const [balance, setBalance] = useState<WalletBalance | null>(null);
  const [transactions, setTransactions] = useState<readonly Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadWalletData();
  }, []);

  const loadWalletData = async () => {
    setLoading(true);
    try {
      const balanceUseCase = createGetBalanceUseCase();
      const transactionsUseCase = createListTransactionsUseCase();

      const [balanceResult, transactionsResult] = await Promise.all([
        balanceUseCase.execute(),
        transactionsUseCase.execute(),
      ]);

      setBalance(balanceResult);
      setTransactions(transactionsResult);
    } catch (error) {
      console.error("Failed to load wallet data:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleTopUp = () => {
    Alert.alert("Top Up", "This feature will be available soon!", [{ text: "OK" }]);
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
        <View className="px-6 pt-4 pb-6">
          <Text variant="h1">My Wallet</Text>
        </View>

        <View className="px-6 mb-6">
          <Card className="bg-primary shadow-lg">
            <CardContent className="py-8">
              <Text className="text-white/80 text-sm mb-2">Current Balance</Text>
              <Text className="text-white text-4xl font-bold mb-6">
                {balance ? formatCurrency(balance.amount, balance.currency) : "---"}
              </Text>
              <Button
                variant="secondary"
                size="lg"
                onPress={handleTopUp}
                className="bg-white"
              >
                <Text className="text-primary font-semibold">Top Up</Text>
              </Button>
            </CardContent>
          </Card>
        </View>

        <View className="px-6">
          <Text variant="h3" className="mb-4">
            Recent Transactions
          </Text>

          {transactions.length === 0 ? (
            <Card>
              <CardContent className="py-8 items-center">
                <Text className="text-muted-foreground">No transactions yet</Text>
              </CardContent>
            </Card>
          ) : (
            <View className="gap-3">
              {transactions.map((transaction) => (
                <Card key={transaction.id}>
                  <CardContent className="py-4">
                    <View className="flex-row justify-between items-center">
                      <View className="flex-1">
                        <Text className="font-semibold text-base mb-1">
                          {transaction.stationName}
                        </Text>
                        <Text className="text-sm text-muted-foreground">
                          {formatDate(transaction.date)}
                        </Text>
                      </View>
                      <Text
                        className="text-lg font-bold"
                        style={{
                          color: transaction.amount >= 0 ? "#10B981" : "#EF4444",
                        }}
                      >
                        {formatCurrencyWithSign(transaction.amount, transaction.currency)}
                      </Text>
                    </View>
                  </CardContent>
                </Card>
              ))}
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

