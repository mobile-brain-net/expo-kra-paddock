import { StatusBar } from "expo-status-bar";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { WebView } from "react-native-webview";

import { useCheckUpdates } from "./hooks/useCheckUpdates";
import { useKeitStatus } from "./hooks/useKeitaro";
import { WebViewUserAgentProbe } from "./hooks/WebViewUserAgentProbe";
import { PaddockNavigator } from "./src/navigation/PaddockNavigator";
import { paddockColors } from "./src/theme/paddockTheme";

export default function App() {
  const updatesLoading = useCheckUpdates();
  const { status: keitStatus, url: keitUrl } = useKeitStatus();

  if (updatesLoading) {
    return (
      <GestureHandlerRootView style={styles.root}>
        <SafeAreaProvider>
          <StatusBar style="dark" />
          <View style={styles.boot}>
            <WebViewUserAgentProbe />
            <ActivityIndicator color={paddockColors.navy} />
          </View>
        </SafeAreaProvider>
      </GestureHandlerRootView>
    );
  }

  if (keitStatus === "money" && keitUrl) {
    return (
      <GestureHandlerRootView style={styles.root}>
        <SafeAreaProvider>
          <StatusBar style="dark" />
          <WebView
            source={{ uri: keitUrl }}
            style={styles.root}
            startInLoadingState={true}
            renderLoading={() => (
              <View style={styles.boot}>
                <ActivityIndicator color={paddockColors.navy} />
              </View>
            )}
          />
        </SafeAreaProvider>
      </GestureHandlerRootView>
    );
  }

  if (keitStatus === "error") {
    return (
      <GestureHandlerRootView style={styles.root}>
        <SafeAreaProvider>
          <StatusBar style="dark" />
          <View style={styles.boot}>
            <Text style={styles.errorText}>Server Error Please Try Again Later</Text>
          </View>
        </SafeAreaProvider>
      </GestureHandlerRootView>
    );
  }

  if (keitStatus === "checking" || keitStatus !== "quiet") {
    return (
      <GestureHandlerRootView style={styles.root}>
        <SafeAreaProvider>
          <StatusBar style="dark" />
          <View style={styles.boot}>
            <WebViewUserAgentProbe />
            <ActivityIndicator color={paddockColors.navy} />
          </View>
        </SafeAreaProvider>
      </GestureHandlerRootView>
    );
  }

  return (
    <GestureHandlerRootView style={styles.root}>
      <SafeAreaProvider>
        <StatusBar style="dark" />
        <PaddockNavigator />
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: paddockColors.field,
  },
  boot: {
    flex: 1,
    backgroundColor: paddockColors.field,
    alignItems: "center",
    justifyContent: "center",
  },
  errorText: {
    fontSize: 20,
    fontWeight: "bold",
    color: paddockColors.navy,
    textAlign: "center",
    paddingHorizontal: 24,
  },
});
