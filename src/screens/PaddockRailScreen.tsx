import { Pressable, StyleSheet, Text, View } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import type { PaddockStackParamList } from "../navigation/types";
import { PaddockDoors } from "../paddock/PaddockDoors";
import { PaddockHeader } from "../paddock/PaddockHeader";
import { stallCountLine } from "../paddock/stallCountLine";
import { usePaddockStall } from "../paddock/usePaddockStall";
import { colors } from "../theme";

type Props = NativeStackScreenProps<PaddockStackParamList, "Rail">;

export function PaddockRailScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets();
  const { stalls, markedCount, canMark, canClear, markNext, clearLast } = usePaddockStall();

  return (
    <View style={styles.screen}>
      <PaddockHeader title="Paddock" onOpenStalls={() => navigation.navigate("StallList")} />
      <Text style={styles.count} accessibilityLiveRegion="polite">
        {stallCountLine(markedCount)}
      </Text>
      <PaddockDoors stalls={stalls} />
      <View style={[styles.actions, { paddingBottom: insets.bottom + 18 }]}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Mark a stall"
          accessibilityState={{ disabled: !canMark }}
          disabled={!canMark}
          onPress={markNext}
          style={({ pressed }) => [
            styles.button,
            styles.markButton,
            !canMark && styles.dim,
            pressed && canMark && styles.pressed,
          ]}
        >
          <Text style={styles.markLabel}>Mark a stall</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Clear the last mark"
          accessibilityState={{ disabled: !canClear }}
          disabled={!canClear}
          onPress={clearLast}
          style={({ pressed }) => [
            styles.button,
            styles.clearButton,
            !canClear && styles.dim,
            pressed && canClear && styles.pressed,
          ]}
        >
          <Text style={styles.clearLabel}>Clear the last mark</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Open the stalls"
          onPress={() => navigation.navigate("PaddockPage")}
          style={({ pressed }) => [styles.button, styles.pageButton, pressed && styles.pressed]}
        >
          <Text style={styles.pageLabel}>Open the stalls</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.field,
  },
  count: {
    color: colors.navy,
    fontSize: 22,
    fontWeight: "700",
    paddingHorizontal: 20,
    paddingBottom: 4,
  },
  actions: {
    paddingHorizontal: 20,
    paddingTop: 12,
    gap: 10,
  },
  button: {
    minHeight: 54,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 16,
  },
  markButton: {
    backgroundColor: colors.navy,
  },
  clearButton: {
    backgroundColor: colors.teal,
  },
  markLabel: {
    color: colors.white,
    fontSize: 17,
    fontWeight: "700",
  },
  clearLabel: {
    color: colors.navy,
    fontSize: 17,
    fontWeight: "700",
  },
  pageButton: {
    backgroundColor: colors.white,
    borderWidth: 1.5,
    borderColor: colors.navy,
  },
  pageLabel: {
    color: colors.navy,
    fontSize: 17,
    fontWeight: "700",
  },
  dim: {
    opacity: 0.38,
  },
  pressed: {
    opacity: 0.84,
  },
});
