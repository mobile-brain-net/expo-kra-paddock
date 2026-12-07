import { useMemo, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { Canvas, Path } from "@shopify/react-native-skia";

import { colors } from "../theme";
import { buildPaddockPaths } from "./buildPaddockPaths";
import type { PaddockStall } from "./paddockTypes";

type Props = {
  stalls: PaddockStall[];
};

export function PaddockDoors({ stalls }: Props) {
  const [size, setSize] = useState({ width: 0, height: 0 });
  const markKey = stalls.map((stall) => stall.mark).join(",");
  const paths = useMemo(
    () => buildPaddockPaths(size.width, size.height, markKey.split(",") as PaddockStall["mark"][]),
    [size.width, size.height, markKey],
  );
  const pictureLabel = stalls
    .map((stall) => `${stall.label} ${stall.mark === "marked" ? "Marked" : "Clear"}`)
    .join(". ");

  return (
    <View style={styles.wrap}>
      <View
        style={styles.canvas}
        accessibilityRole="image"
        accessibilityLabel={pictureLabel}
        onLayout={(event) => {
          const { width, height } = event.nativeEvent.layout;
          setSize({ width, height });
        }}
      >
        {size.width > 0 && size.height > 0 ? (
          <Canvas style={{ width: size.width, height: size.height }}>
            <Path path={paths.roof} color={colors.navy} style="fill" />
            <Path path={paths.voidFill} color={colors.opening} style="fill" />
            <Path path={paths.slab} color={colors.navy} style="fill" />
            <Path path={paths.seam} color={colors.field} style="fill" />
            <Path path={paths.frame} color={colors.navy} style="fill" />
            <Path path={paths.latch} color={colors.teal} style="fill" />
            <Path path={paths.rail} color={colors.navy} style="fill" />
          </Canvas>
        ) : null}
      </View>
      <View style={styles.captions}>
        {stalls.map((stall) => {
          const state = stall.mark === "marked" ? "Marked" : "Clear";
          return (
            <View key={stall.id} style={styles.caption} accessibilityLabel={`${stall.label} ${state}`}>
              <Text style={styles.captionLabel} numberOfLines={1}>
                {stall.label}
              </Text>
              <Text style={styles.captionState}>{state}</Text>
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flex: 1,
    paddingBottom: 4,
  },
  canvas: {
    flex: 1,
  },
  captions: {
    flexDirection: "row",
    paddingHorizontal: 18,
    gap: 8,
  },
  caption: {
    flex: 1,
    alignItems: "center",
  },
  captionLabel: {
    color: colors.navy,
    fontSize: 13,
    fontWeight: "700",
  },
  captionState: {
    color: colors.navy,
    fontSize: 12,
    marginTop: 1,
  },
});
