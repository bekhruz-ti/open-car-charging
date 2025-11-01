import type { BottomTabScreenProps } from "@react-navigation/bottom-tabs";

export type RootTabParamList = {
  Map: undefined;
  Stations: undefined;
  Wallet: undefined;
  Profile: undefined;
};

export type RootTabScreenProps<T extends keyof RootTabParamList> = BottomTabScreenProps<
  RootTabParamList,
  T
>;

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootTabParamList {}
  }
}

