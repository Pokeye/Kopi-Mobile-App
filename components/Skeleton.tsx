import { useEffect } from "react";
import { StyleSheet, type DimensionValue } from "react-native";
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withRepeat,
    withTiming,
} from "react-native-reanimated";

import { BRAND } from "@/constants/brand";

export function Skeleton({
  height,
  width,
  radius = 18,
}: {
  height: number;
  width?: DimensionValue;
  radius?: number;
}) {
  const a = useSharedValue(0.35);

  useEffect(() => {
    a.value = withRepeat(withTiming(0.75, { duration: 900 }), -1, true);
  }, [a]);

  const style = useAnimatedStyle(() => ({ opacity: a.value }));

  return (
    <Animated.View
      style={[
        styles.base,
        {
          height,
          width: (width ?? "100%") as DimensionValue,
          borderRadius: radius,
        },
        style,
      ]}
    />
  );
}

const styles = StyleSheet.create({
  base: {
    backgroundColor: "rgba(204,136,153,0.18)",
    overflow: "hidden",
    ...BRAND.shadow.soft,
  },
});
