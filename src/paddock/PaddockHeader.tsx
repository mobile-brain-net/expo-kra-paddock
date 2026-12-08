import { Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { paddockColors } from "../theme/paddockTheme";

type Props = {
  title: string;
  onOpenStalls?: () => void;
  onBack?: () => void;
};

export function PaddockHeader({ title, onOpenStalls, onBack }: Props) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.bar, { paddingTop: insets.top + 8 }]}>
      <View style={styles.mark} accessibilityLabel="Brand mark R">
        <Text style={styles.letter}>R</Text>
        <View style={styles.badge} />
      </View>
      <Text style={styles.title}>{title}</Text>
      {onBack ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Back to paddock"
          onPress={onBack}
          style={styles.chip}
        >
          <Text style={styles.chipLabel}>Back</Text>
        </Pressable>
      ) : null}
      {onOpenStalls ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Open stall list"
          onPress={onOpenStalls}
          style={styles.chip}
        >
          <Text style={styles.chipLabel}>Stalls</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingBottom: 8,
    gap: 10,
  },
  mark: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  letter: {
    color: paddockColors.navy,
    fontSize: 26,
    fontWeight: "800",
    lineHeight: 30,
  },
  badge: {
    width: 8,
    height: 8,
    marginTop: 2,
    marginLeft: 2,
    backgroundColor: paddockColors.teal,
  },
  title: {
    flex: 1,
    color: paddockColors.navy,
    fontSize: 18,
    fontWeight: "700",
  },
  chip: {
    minHeight: 40,
    paddingHorizontal: 14,
    borderRadius: 20,
    backgroundColor: paddockColors.navy,
    alignItems: "center",
    justifyContent: "center",
  },
  chipLabel: {
    color: paddockColors.white,
    fontSize: 15,
    fontWeight: "700",
  },
});
