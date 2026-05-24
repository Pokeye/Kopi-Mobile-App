import { LinearGradient } from "expo-linear-gradient";
import { useEffect, useState } from "react";
import { Platform, StyleSheet, Text, View } from "react-native";
import Animated, {
  Easing,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from "react-native-reanimated";

import { FlowerArtwork } from "@/components/FlowerArtwork";
import { BRAND } from "@/constants/brand";

export function AppSplashOverlay({ ready }: { ready: boolean }) {
  const [visible, setVisible] = useState(true);
  const opacity = useSharedValue(1);
  const scale = useSharedValue(1);

  useEffect(() => {
    if (!ready) return;

    scale.value = withTiming(1.02, {
      duration: 500,
      easing: Easing.out(Easing.quad),
    });
    opacity.value = withDelay(
      350,
      withTiming(
        0,
        { duration: 420, easing: Easing.inOut(Easing.quad) },
        (finished) => {
          if (finished) runOnJS(setVisible)(false);
        },
      ),
    );
  }, [opacity, ready, scale]);

  const style = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ scale: scale.value }],
  }));

  if (!visible) return null;

  return (
    <Animated.View
      {...(Platform.OS === "web" ? {} : { pointerEvents: "none" as const })}
      style={[
        StyleSheet.absoluteFill,
        style,
        // react-native-web: pointerEvents prop is deprecated; use style.pointerEvents.
        Platform.OS === "web" ? ({ pointerEvents: "none" } as any) : null,
      ]}
    >
      <LinearGradient
        colors={BRAND.gradients.cream}
        style={StyleSheet.absoluteFill}
      />
      <View style={styles.center}>
        <View style={styles.art}>
          <FlowerArtwork type="roses" size={150} />
        </View>
        <Text style={styles.title}>kopi</Text>
        <Text style={styles.sub}>modern flower boutique</Text>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingBottom: 40,
  },
  art: {
    marginBottom: 14,
    opacity: 0.9,
  },
  title: {
    fontSize: 40,
    fontWeight: "900",
    letterSpacing: 0.6,
    color: BRAND.palette.ink,
  },
  sub: {
    marginTop: 8,
    fontSize: 13,
    fontWeight: "700",
    letterSpacing: 0.8,
    color: "rgba(27,26,26,0.65)",
    textTransform: "uppercase",
  },
});
