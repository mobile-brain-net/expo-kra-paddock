import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { StyleSheet, View } from "react-native";
import { WebView } from "react-native-webview";

import type { PaddockStackParamList } from "../navigation/paddockTypes";
import { paddockColors } from "../theme/paddockTheme";
import { PaddockHeader } from "../paddock/PaddockHeader";
import { renderPaddockPage } from "../paddock/renderPaddockPage";
import { usePaddockStall } from "../paddock/usePaddockStall";

type Props = NativeStackScreenProps<PaddockStackParamList, "PaddockPage">;

export function PaddockPageScreen({ navigation }: Props) {
  const { stalls, markedCount } = usePaddockStall();
  const html = renderPaddockPage(stalls, markedCount);

  return (
    <View style={styles.screen}>
      <PaddockHeader title="The stalls" onBack={() => navigation.goBack()} />
      <WebView
        source={{ html }}
        originWhitelist={["about:blank"]}
        javaScriptEnabled={false}
        domStorageEnabled={false}
        setSupportMultipleWindows={false}
        allowFileAccess={false}
        onShouldStartLoadWithRequest={(request) => request.url === "about:blank"}
        style={styles.page}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: paddockColors.field,
  },
  page: {
    flex: 1,
    backgroundColor: paddockColors.field,
  },
});
