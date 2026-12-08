import { ScrollView, StyleSheet, Text, View } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import type { PaddockStackParamList } from "../navigation/paddockTypes";
import { PaddockHeader } from "../paddock/PaddockHeader";
import { StallDoorChip } from "../paddock/StallDoorChip";
import { stallCountLine } from "../paddock/stallCountLine";
import { usePaddockStall } from "../paddock/usePaddockStall";
import { paddockColors } from "../theme/paddockTheme";

type Props = NativeStackScreenProps<PaddockStackParamList, "StallList">;

export function StallListScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets();
  const { stalls, markedCount } = usePaddockStall();

  return (
    <View style={styles.screen}>
      <PaddockHeader title="Stalls" onBack={() => navigation.goBack()} />
      <Text style={styles.count}>{stallCountLine(markedCount)}</Text>
      <ScrollView
        contentContainerStyle={[styles.list, { paddingBottom: insets.bottom + 24 }]}
      >
        {stalls.map((stall) => {
          const state = stall.mark === "marked" ? "Marked" : "Clear";
          return (
            <View
              key={stall.id}
              style={styles.row}
              accessibilityLabel={`${stall.label} ${state}`}
            >
              <StallDoorChip mark={stall.mark} />
              <View style={styles.copy}>
                <Text style={styles.label}>{stall.label}</Text>
                <Text style={styles.state}>{state}</Text>
              </View>
            </View>
          );
        })}
        <View style={styles.rail} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: paddockColors.field,
  },
  count: {
    color: paddockColors.navy,
    fontSize: 22,
    fontWeight: "700",
    paddingHorizontal: 20,
    paddingBottom: 8,
  },
  list: {
    paddingHorizontal: 20,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    paddingVertical: 10,
  },
  copy: {
    flex: 1,
  },
  label: {
    color: paddockColors.navy,
    fontSize: 20,
    fontWeight: "700",
  },
  state: {
    color: paddockColors.navy,
    fontSize: 16,
    marginTop: 2,
  },
  rail: {
    marginTop: 8,
    height: 10,
    backgroundColor: paddockColors.navy,
  },
});
