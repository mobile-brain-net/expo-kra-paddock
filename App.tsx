import { StatusBar } from "expo-status-bar";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { PaddockNavigator } from "./src/navigation/PaddockNavigator";
import { colors } from "./src/theme";

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1, backgroundColor: colors.field }}>
      <SafeAreaProvider>
        <StatusBar style="dark" />
        <PaddockNavigator />
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
