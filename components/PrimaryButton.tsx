import { LinearGradient } from "expo-linear-gradient";
import type { ReactNode } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withSpring,
} from "react-native-reanimated";

import { BRAND } from "@/constants/brand";

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

type Props = {
  title: string;
  onPress?: () => void;
  disabled?: boolean;
  left?: ReactNode;
};

export function PrimaryButton({ title, onPress, disabled, left }: Props) {
  const scale = useSharedValue(1);

  const style = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <AnimatedPressable
      disabled={disabled}
      onPress={onPress}
      onPressIn={() => {
        scale.value = withSpring(0.98, { damping: 16, stiffness: 260 });
      }}
      onPressOut={() => {
        scale.value = withSpring(1, { damping: 16, stiffness: 260 });
      }}
      style={[style, { opacity: disabled ? 0.55 : 1 }]}
    >
      <LinearGradient
        colors={BRAND.gradients.rose}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.btn}
      >
        <View style={styles.glow} />
        <View style={styles.row}>
          {left ? <View style={{ marginRight: 10 }}>{left}</View> : null}
          <Text style={styles.text}>{title}</Text>
        </View>
      </LinearGradient>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  btn: {
    borderRadius: BRAND.radius.button,
    paddingVertical: 14,
    paddingHorizontal: 16,
    overflow: "hidden",
  },
  row: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    color: "#1B1A1A",
    fontSize: 16,
    fontWeight: "700",
    letterSpacing: 0.2,
  },
  glow: {
    position: "absolute",
    left: -40,
    top: -60,
    width: 140,
    height: 140,
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,0.35)",
  },
});
