import { StatusBar } from "expo-status-bar";
import { NavigationContainer } from "@react-navigation/native";
import { PortalHost } from "@rn-primitives/portal";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import "./global.css";
import { DIProvider } from "./src/app/providers/DIProvider";
import { BottomTabs } from "./src/app/navigation/BottomTabs";

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <DIProvider>
        <NavigationContainer>
          <BottomTabs />
          <StatusBar style="auto" />
        </NavigationContainer>
      </DIProvider>
      <PortalHost />
    </GestureHandlerRootView>
  );
}
