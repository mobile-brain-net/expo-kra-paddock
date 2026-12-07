import { StyleSheet, View } from "react-native";

import { colors } from "../theme";
import type { StallMark } from "./paddockTypes";

type Props = {
  mark: StallMark;
};

export function StallDoorChip({ mark }: Props) {
  const marked = mark === "marked";
  return (
    <View
      style={[styles.door, marked ? styles.shut : styles.open]}
      importantForAccessibility="no-hide-descendants"
      accessibilityElementsHidden
    >
      <View style={styles.beam} />
      {marked ? <View style={styles.latch} /> : <View style={styles.splitOpen} />}
      {marked ? <View style={styles.splitShut} /> : null}
      <View style={styles.sill} />
    </View>
  );
}

const styles = StyleSheet.create({
  door: {
    width: 52,
    height: 78,
    borderWidth: 4,
    borderColor: colors.navy,
    overflow: "hidden",
  },
  open: {
    backgroundColor: colors.opening,
  },
  shut: {
    backgroundColor: colors.navy,
  },
  beam: {
    height: 6,
    backgroundColor: colors.navy,
  },
  latch: {
    position: "absolute",
    top: 22,
    right: 6,
    width: 10,
    height: 10,
    backgroundColor: colors.teal,
  },
  splitOpen: {
    position: "absolute",
    top: 36,
    left: 4,
    right: 4,
    height: 3,
    backgroundColor: colors.navy,
  },
  splitShut: {
    position: "absolute",
    top: 36,
    left: 4,
    right: 4,
    height: 3,
    backgroundColor: colors.field,
  },
  sill: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    height: 6,
    backgroundColor: colors.navy,
  },
});
